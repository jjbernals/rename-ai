// ================== CONFIG ==================
const API_ORIGIN  = "";          // <= vacío
const AI_ENDPOINT = `/api/proxy/classify`;
const BATCH_SIZE  = 20; // tamaño de lote para la IA

// ================== Helpers DOM ==================
const $ = (sel, root = document) => root.querySelector(sel);

const results        = $("#results");        // <tbody>
const batchInfoEl    = $("#batchInfo");
const input          = $("#fileInput");
const drop           = $("#dropzone");
const btnClear       = $("#btnClear");
const btnZipRenamed  = $("#btnZipRenamed");
const btnClassify    = $("#btnClassify");
const btnFile        = $("#fileBtn");
const scaleSel       = $("#scaleSelect");
const chkAll         = $("#chkAllPages");
const maxPagesInput  = $("#maxPages");
const aiStatus       = $("#aiStatus");
const aiProgressWrap = $("#aiProgressWrap");
const aiProgressBar  = $("#aiProgressBar");

// ================== Estado ==================
// rows: [{ name, file, pages, progress(0..100), firstImage, ai, dom }]
const state = { rows: [] };

// ================== Drag & Drop ==================
["dragenter","dragover","dragleave","drop"].forEach(evt => {
    window.addEventListener(evt, e => { e.preventDefault(); e.stopPropagation(); });
});
["dragenter","dragover"].forEach(evt => {
    drop.addEventListener(evt, () => drop.classList.add("border-teal-400"));
});
["dragleave","drop"].forEach(evt => {
    drop.addEventListener(evt, () => drop.classList.remove("border-teal-400"));
});

// ================== Input ==================
btnFile.addEventListener("click", (e) => { e.stopPropagation(); input.click(); });
drop.addEventListener("click", (e) => { if (e.target === drop) input.click(); });

input.addEventListener("change", async (e) => {
    if (!e.target.files?.length) return;
    await handleFiles(e.target.files);
    input.value = "";
});

drop.addEventListener("drop", async (e) => {
    const files = e.dataTransfer?.files;
    if (!files?.length) return;
    await handleFiles(files);
});

// ================== Botones globales ==================
btnClear?.addEventListener("click", () => {
    results.innerHTML = "";
    state.rows = [];
    btnClassify.disabled   = true;
    btnZipRenamed.disabled = true;
    batchInfoEl.textContent = "0 archivos";
    hideAIProgress();
});

btnZipRenamed?.addEventListener("click", async () => {
    if (!state.rows.length) return;
    const zip = new JSZip();
    for (const r of state.rows) {
        const newName = r.ai?.sugerido ? r.ai.sugerido : r.name;
        const buf = await r.file.arrayBuffer();
        zip.file(safePdfName(newName), buf);
    }
    const blob = await zip.generateAsync({ type: "blob" });
    triggerDownload(blob, `pdfs_renombrados.zip`);
});

btnClassify?.addEventListener("click", classifyWithAI);

// ================== Utils ==================
function triggerDownload(blob, filename) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
}
const safePdfName = (n) => {
    const base = n.replace(/[\\/:*?"<>|]+/g, "_").trim();
    return base.toLowerCase().endsWith(".pdf") ? base : `${base}.pdf`;
};

// ---- Progreso global suave (interpolado) ----
const smooth = { timer: null, shown: 0, target: 0 };

function showAIProgress() {
    aiStatus?.classList.remove("hidden");
    aiProgressWrap?.classList.remove("hidden");

    // estado inicial
    smooth.shown  = 0;
    smooth.target = 30;          // ⚡ sube hasta 30% apenas inicia
    setAIProgress(0);

    if (smooth.timer) clearInterval(smooth.timer);
    smooth.timer = setInterval(() => {
        // avanza suavemente hacia el target (cap en 99% hasta el final real)
        const cap = Math.min(99, smooth.target - 0.5);
        smooth.shown = Math.min(cap, smooth.shown + Math.max(0.5, (smooth.target - smooth.shown) * 0.2));
        setAIProgress(Math.round(smooth.shown));
    }, 80);
}


function setAIProgress(pct) {
    aiProgressBar.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    aiStatus.textContent = `Clasificando… ${pct}%`;
}

function hideAIProgress() {
    if (smooth.timer) { clearInterval(smooth.timer); smooth.timer = null; }
    setAIProgress(100);
    setTimeout(() => {
        aiStatus?.classList.add("hidden");
        aiProgressWrap?.classList.add("hidden");
        setAIProgress(0);
    }, 400);
}

// ================== Tabla ==================
function addRow(name) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
    <td class="px-4 py-2 truncate">${name}</td>
    <td class="px-4 py-2 text-slate-600 pages">—</td>
    <td class="px-4 py-2">
      <div class="w-40 h-2 rounded bg-slate-200 overflow-hidden">
        <div class="bar h-2 bg-teal-500" style="width:0%"></div>
      </div>
    </td>
  `;
    results.appendChild(tr);
    return {
        tr,
        pagesEl: tr.querySelector(".pages"),
        bar:     tr.querySelector(".bar"),
    };
}

function setProgress(row, pct) {
    row.progress = pct;
    row.dom.bar.style.width = `${Math.max(0, Math.min(100, pct))}%`;
}

// ================== Flujo de archivos ==================
async function handleFiles(fileList) {
    const files = Array.from(fileList).filter(f => f.type === "application/pdf");
    if (!files.length) return;

    for (const file of files) {
        const dom = addRow(file.name);
        const r = { name: file.name, file, pages: 0, progress: 0, firstImage: null, ai: null, dom };
        state.rows.push(r);
        renderPdfMinimal(r).catch(console.error);
    }

    batchInfoEl.textContent = `${state.rows.length} archivos`;
    btnClassify.disabled = state.rows.length === 0;
    btnZipRenamed.disabled = true;
}

async function renderPdfMinimal(row) {
    const buf = await row.file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: buf }).promise;

    const renderAll = $("#chkAllPages").checked;
    const maxPages  = Math.max(1, parseInt($("#maxPages").value || "1", 10));
    const scale     = parseFloat($("#scaleSelect").value || "1.5");
    const total     = renderAll ? Math.min(pdf.numPages, maxPages) : 1;

    row.pages = pdf.numPages;
    row.dom.pagesEl.textContent = String(row.pages);

    // solo primera página -> dataURL para IA
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: ctx, viewport }).promise;
    row.firstImage = canvas.toDataURL("image/png");

    // progreso por fila (simple)
    setProgress(row, 100);
    pdf.cleanup();
}

// ================== IA por lotes con progreso suave ==================
async function classifyWithAI() {
    if (!state.rows.length) return;

    btnClassify.disabled = true;
    btnZipRenamed.disabled = true;
    showAIProgress();

    // trocear en lotes
    const chunks = [];
    for (let i = 0; i < state.rows.length; i += BATCH_SIZE) {
        chunks.push(state.rows.slice(i, i + BATCH_SIZE));
    }

    const totalItems = state.rows.length;
    let processed = 0;

    for (let i = 0; i < chunks.length; i++) {
        const chunk = chunks[i];

        const payload = {
            items: chunk.map(r => ({
                filename: r.name,
                images: r.firstImage ? [r.firstImage] : []
            }))
        };

        try {
            const resp = await fetch(AI_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (resp.ok) {
                const data = await resp.json(); // { resultados: [...] }
                const byName = Object.fromEntries((data.resultados || []).map(r => [r.filename, r]));
                for (const r of chunk) {
                    r.ai = byName[r.name] || null; // guardamos para renombrar
                }
            } else {
                console.error("IA error:", await resp.text());
            }
        } catch (e) {
            console.error("IA exception:", e);
        }

        processed += chunk.length;
        smooth.target = 30 + Math.round((processed / totalItems) * 70);
    }

    // finalizar suave al 100%
    smooth.target = 100;
    setTimeout(() => {
        hideAIProgress();
        btnClassify.disabled = false;
        btnZipRenamed.disabled = false;
    }, 500);
}
