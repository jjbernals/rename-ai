"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";

export default function ContactForm(){
    const { register, handleSubmit, reset } = useForm();
    const [ok, setOk] = useState<string | null>(null);

    const onSubmit = async (values: any) => {
        setOk(null);
        const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values)
        });
        if(res.ok){ setOk("¡Gracias! Te escribiremos pronto."); reset(); }
        else { setOk("No se pudo enviar. Intenta luego."); }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <input {...register("name", { required: true })} placeholder="Nombre" className="w-full rounded-lg border px-3 py-2" />
            <input {...register("email", { required: true })} placeholder="Email" className="w-full rounded-lg border px-3 py-2" />
            <textarea {...register("message", { required: true })} placeholder="Cuéntanos tu caso" className="w-full rounded-lg border px-3 py-2" />
            <button className="px-4 py-2 rounded-lg bg-slate-900 text-white">Enviar</button>
            {ok && <p className="text-sm text-slate-600">{ok}</p>}
        </form>
    );
}