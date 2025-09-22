import Link from "next/link";
export default function CTA(){
    return (
        <section className="mx-auto max-w-6xl px-4 py-16 text-center">
            <div className="magic-card p-10">
                <h3 className="text-2xl font-bold">¿Listo para acelerar tu operación?</h3>
                <p className="text-slate-600 mt-2">Hablemos y te armamos el modelo a la medida.</p>
                <Link href="/pricing" className="inline-block mt-5 px-5 py-2.5 rounded-xl bg-slate-900 text-white">Contactar ventas</Link>
            </div>
        </section>
    );
}