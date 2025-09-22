import PricingCards from "@/components/PricingCards";
import ContactForm from "@/components/ContactForm";

export default function PricingPage(){
    return (
        <div className="mx-auto max-w-6xl px-4 py-12 space-y-8">
            <h1 className="text-3xl font-bold">Licenciamiento</h1>
            <PricingCards />
            <div className="magic-card p-6">
                <h2 className="text-xl font-semibold">Contactar ventas</h2>
                <p className="text-sm text-slate-600 mb-4">Déjanos tus datos y te escribimos.</p>
                <ContactForm />
            </div>
        </div>
    );
}