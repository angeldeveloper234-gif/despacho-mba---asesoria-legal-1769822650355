import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-end pb-20 overflow-hidden bg-[#030303] text-white">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop" 
                    alt="Law Office Architecture" 
                    className="w-full h-full object-cover opacity-40 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/60 to-transparent" />
            </div>

            <div className="container px-4 md:px-6 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
                <div className="md:col-span-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-6"
                    >
                        <span className="text-[#C6A87C] uppercase tracking-[0.2em] text-sm font-medium border-l-2 border-[#C6A87C] pl-4">
                            Despacho MBA | Est. 2024
                        </span>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="font-display font-normal"
                    >
                        {/* HTML Content from Blueprint translated to Spanish */}
                        <h1>
                            <span className="block text-white/40 italic text-4xl md:text-6xl mb-2">Reinventando la</span> 
                            <span className="block text-white text-6xl md:text-9xl leading-none">DEFENSA</span> 
                            <span className="block text-[#C6A87C] ml-0 md:ml-20 text-6xl md:text-9xl leading-none">LEGAL</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="mt-12"
                    >
                        <Button 
                            size="lg" 
                            className="bg-[#C6A87C] text-black hover:bg-white rounded-none px-8 py-6 text-lg tracking-wide uppercase transition-all duration-300"
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Iniciar Consulta
                        </Button>
                    </motion.div>
                </div>

                <div className="md:col-span-4 flex justify-end">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 }}
                        className="bg-[#111] border border-white/10 p-6 max-w-xs backdrop-blur-md"
                    >
                        <div className="text-[#C6A87C] text-4xl font-display mb-2">2024</div>
                        <div className="text-white/60 text-sm uppercase tracking-widest mb-4">Oaxaca, México</div>
                        <p className="text-zinc-400 text-sm leading-relaxed">
                            Comprometidos con la excelencia jurídica y la protección estratégica de su patrimonio.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}