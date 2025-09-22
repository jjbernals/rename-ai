import "../styles/globals.css";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="es" suppressHydrationWarning>
        <body className="min-h-screen antialiased text-slate-900 bg-slate-50">
        {children}
        </body>
        </html>
    );
}