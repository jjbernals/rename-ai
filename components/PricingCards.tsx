export default function PricingCards(){
    return (
        <div className="grid md:grid-cols-2 gap-6">
            <div className="magic-card p-6">
                <h3 className="text-xl font-bold">SaaS</h3>
                <p className="text-slate-600 text-sm mt-1">Suscripción mensual, soporte y mejoras continuas.</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700 list-disc list-inside">
                    <li>Renombrado por IA (lotes)</li>
                    <li>Soporte por correo (24-48h)</li>
                    <li>Panel básico de uso</li>
                </ul>
            </div>
            <div className="magic-card p-6">
                <h3 className="text-xl font-bold">On‑premise</h3>
                <p className="text-slate-600 text-sm mt-1">Instalación en tu infraestructura, reglas personalizadas.</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700 list-disc list-inside">
                    <li>Despliegue local</li>
                    <li>Integración con sistemas internos</li>
                    <li>SLA opcional</li>
                </ul>
            </div>
        </div>
    );
}