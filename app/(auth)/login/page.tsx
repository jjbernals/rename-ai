export default function LoginPage(){
    return (
        <div className="mx-auto max-w-md px-4 py-16">
            <div className="magic-card p-6">
                <h1 className="text-2xl font-bold">Login</h1>
                <p className="text-sm text-slate-600">(Integrar con tu backend más adelante)</p>
                <form className="mt-4 space-y-3">
                    <input placeholder="Email" className="w-full rounded-lg border px-3 py-2" />
                    <input type="password" placeholder="Contraseña" className="w-full rounded-lg border px-3 py-2" />
                    <button className="px-4 py-2 rounded-lg bg-slate-900 text-white w-full">Entrar</button>
                </form>
            </div>
        </div>
    );
}