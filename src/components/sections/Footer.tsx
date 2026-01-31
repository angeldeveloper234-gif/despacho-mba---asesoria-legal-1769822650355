import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="bg-[#030303] text-white pt-24 pb-12 border-t border-white/10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center">
                    <h2 className="text-[12vw] leading-none font-display font-bold text-[#1a1a1a] select-none">
                        DESPACHO MBA
                    </h2>
                    <div className="flex flex-col md:flex-row justify-between w-full mt-12 pt-8 border-t border-white/10 text-sm text-zinc-500 uppercase tracking-widest">
                        <p>© 2024 Despacho MBA. Todos los derechos reservados.</p>
                        <div className="flex gap-8 mt-4 md:mt-0">
                            <a href="#" className="hover:text-[#C6A87C] transition-colors">Aviso de Privacidad</a>
                            <a href="#" className="hover:text-[#C6A87C] transition-colors">Términos Legales</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}