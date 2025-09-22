export default function Features() {
    const items = [
        { t: "Renombrado por IA", d: "Clasifica documento y propone nombre estándar (CC, FURIPS, licencia, etc.)." },
        { t: "Por lotes", d: "Procesa archivos en masa con progreso fluido y descarga ZIP." },
        { t: "Privado", d: "Render PDF -> imagen en tu navegador; solo enviamos 1 vista a la IA." },
        { t: "Personalizable", d: "Reglas por cliente y esquemas de salida adaptables." },
    ];
    return (
        <section className="mx-auto max-w-6xl px-4 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((it) => (
                <div key={it.t} className="magic-card p-5">
                    <h3 className="font-semibold">{it.t}</h3>
                    <p className="text-sm text-slate-600 mt-1">{it.d}</p>
                </div>
            ))}
        </section>
    );
}