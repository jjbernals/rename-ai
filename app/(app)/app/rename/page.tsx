export default function RenameApp(){
    return (
        <div className="mx-auto max-w-6xl px-4 py-6">
            <div className="h-[78vh] w-full magic-card overflow-hidden">
                <iframe
                    src="/legacy-renamer/index.html"
                    className="w-full h-full"
                    loading="eager"
                    title="Renombrador IA"
                />
            </div>
        </div>
    );
}