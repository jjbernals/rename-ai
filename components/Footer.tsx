export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white/60">
            <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-500">
                © {new Date().getFullYear()} Renombrador IA — Todos los derechos reservados.
            </div>
        </footer>
    );
}