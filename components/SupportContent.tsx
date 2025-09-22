export default function SupportContent(){
    return (
        <div className="space-y-6">
            <div className="magic-card p-6">
                <h3 className="font-semibold">SLA</h3>
                <p className="text-sm text-slate-600">Soporte estándar 24–48h hábiles por correo. Planes priorizados disponibles.</p>
            </div>
            <div className="magic-card p-6">
                <h3 className="font-semibold">Canales</h3>
                <p className="text-sm text-slate-600">Correo, y opcionalmente WhatsApp/Slack para planes empresariales.</p>
            </div>
            <div className="magic-card p-6">
                <h3 className="font-semibold">FAQs</h3>
                <ul className="text-sm text-slate-600 list-disc list-inside">
                    <li>¿Mis datos salen? — Solo 1 imagen por archivo (página 1) para clasificar.</li>
                    <li>¿Puedo definir mis nombres? — Sí, reglas por cliente.</li>
                </ul>
            </div>
        </div>
    );
}