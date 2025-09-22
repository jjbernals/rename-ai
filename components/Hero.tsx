import Link from "next/link";
export default function Hero() {
    return (
        <section className="magic-hero">
            <div className="mx-auto max-w-6xl px-4 py-20 text-center">
                <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                    Renombrador masivo con <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-purple-600">IA</span>
                </h1>
                <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                    Renombra miles de PDFs automáticamente a partir de su contenido. Modelos de IA ajustados a tu negocio y reglas por cliente.
                </p>
                <div className="mt-8 flex items-center justify-center gap-3">
                    <Link href="/app/rename" className="px-5 py-2.5 rounded-xl bg-slate-900 text-white">Probar ahora</Link>
                    <Link href="/pricing" className="px-5 py-2.5 rounded-xl bg-white border border-slate-200">Contactar ventas</Link>
                </div>
            </div>
        </section>
    );
}