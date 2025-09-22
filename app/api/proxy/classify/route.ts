// app/api/ai/classify/route.ts
import { NextRequest, NextResponse } from "next/server";

const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-5-mini";

export const runtime = "nodejs";             // o "edge" si no usas SDK con streams
export const maxDuration = 60;               // Vercel function timeout seguro

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { items } = body || {};
        if (!Array.isArray(items) || !items.length) {
            return NextResponse.json({ error: "items vacío" }, { status: 400 });
        }

        // ====== Esquema igual al de tu server.js ======
        const schema = {
            name: "ClasificacionLote",
            schema: {
                type: "object",
                additionalProperties: false,
                properties: {
                    resultados: {
                        type: "array",
                        items: {
                            type: "object",
                            additionalProperties: false,
                            properties: {
                                filename:         { type: "string" },
                                tipo:             { type: "string", enum: ["documento_identidad","furips","licencia_vehiculo","desconocido"] },
                                numero_documento: { type: "string" },
                                nombre_persona:   { type: "string" },
                                placa:            { type: "string" },
                                confianza:        { type: "number" },
                                sugerido:         { type: "string" }
                            },
                            required: ["filename","tipo","numero_documento","nombre_persona","placa","confianza","sugerido"]
                        }
                    }
                },
                required: ["resultados"]
            },
            strict: true
        };

        const MAX_IMGS_PER_FILE = 1;

        const messages: any[] = [
            {
                role: "system",
                content:
                    "Eres un asistente que clasifica documentos colombianos a partir de imágenes. " +
                    "Tipos: documento_identidad (CC/TI/CE o licencia de conducir como identificación personal), furips, licencia_vehiculo (tarjeta de propiedad/licencia del vehículo), desconocido. " +
                    "Siempre devuelve TODOS los campos del esquema. Si un dato no aplica o no se puede extraer, devuelve \"\". " +
                    "confianza entre 0 y 1. " +
                    "Reglas de nombre sugerido: " +
                    " - documento_identidad: 'DOCUMENTO_IDENTIDAD(<numero>).pdf' " +
                    " - furips: 'furip_de_<nombre_persona>.pdf' (guiones_bajos) " +
                    " - licencia_vehiculo: 'licencia_vehiculo(<placa>).pdf' " +
                    "Si no estás seguro, usa tipo='desconocido' y sugerido = filename original."
            }
        ];

        for (const item of items) {
            const imgs = Array.isArray(item.images) ? item.images.slice(0, MAX_IMGS_PER_FILE) : [];
            const content = [
                { type: "text", text: `Archivo: ${item.filename}. Identifica tipo y datos clave.` },
                ...imgs.map((dataUrl) => ({ type: "image_url", image_url: { url: dataUrl } }))
            ];
            messages.push({ role: "user", content });
        }

        // ==== Llamada a OpenAI ====
        // Puedes usar fetch directo a la API; así evitas instalar SDK.
        const r = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: OPENAI_MODEL,
                messages,
                // response_format con json_schema (idéntico a tu server.js):
                response_format: { type: "json_schema", json_schema: schema }
            })
        });

        if (!r.ok) {
            const errText = await r.text();
            return NextResponse.json({ error: "OpenAI error", detail: errText }, { status: 500 });
        }

        const ai = await r.json();
        let data: any;
        try {
            data = JSON.parse(ai.choices?.[0]?.message?.content || "{}");
        } catch {
            return NextResponse.json({ error: "Respuesta IA no válida" }, { status: 500 });
        }

        const clean = (s: string) =>
            (s || "")
                .replace(/[\\/:*?"<>|]+/g, "_")
                .replace(/\s+/g, " ")
                .trim();

        const resultados = (data.resultados || []).map((item: any) => ({
            ...item,
            filename: clean(item.filename),
            sugerido: clean(item.sugerido)
        }));

        return NextResponse.json({ resultados });
    } catch (err: any) {
        return NextResponse.json({ error: "Error IA", detail: String(err?.message || err) }, { status: 500 });
    }
}
