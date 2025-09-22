import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

export default <Partial<Config>>{
    darkMode: ["class"],
    content: [
        "./components/**/*.{ts,tsx}",
        "./app/**/*.{ts,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["Inter", ...(fontFamily.sans as string[])],
            },
            backgroundImage: {
                "magic-gradient": "radial-gradient(ellipse at 20% -10%, rgba(56,189,248,0.25), transparent 35%), radial-gradient(ellipse at 80% 0%, rgba(147,51,234,0.20), transparent 40%)",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
};