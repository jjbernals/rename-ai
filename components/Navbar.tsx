"use client";
import Link from "next/link";
export default function Navbar() {
    return (
        <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-slate-200">
            <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
                <Link href="/" className="font-semibold">Renombrador IA</Link>
                <nav className="flex items-center gap-6 text-sm">
                    <Link href="/pricing">Precios</Link>
                    <Link href="/support">Soporte</Link>
                    <Link href="/app/rename" className="px-3 py-1.5 rounded-lg bg-slate-900 text-white">Abrir app</Link>
                    <Link href="/login" className="text-slate-600">Login</Link>
                </nav>
            </div>
        </header>
    );
}