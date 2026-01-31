import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
    return (
        <section id="testimonials" className="bg-[#030303] text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[80vh]">
                {/* Image Side */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="relative h-[50vh] md:h-full order-2 md:order-1"
                >
                    <img 
                        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop" 
                        alt="Professional Portrait" 
                        className="absolute inset-0 w-full h-full object-cover grayscale contrast-125"
                    />
                    <div className="absolute inset-0 bg-[#C6A87C]/10 mix-blend-overlay" />
                </motion.div>

                {/* Text Side */}
                <div className="flex flex-col justify-center p-12 md:p-24 order-1 md:order-2 bg-[#080808]">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Quote className="w-12 h-12 text-[#C6A87C] mb-8 opacity-50" />
                        <blockquote className="font-display text-3xl md:text-5xl leading-tight mb-12">
                            "Confiamos en <span className="text-[#C6A87C]">MBA</span>. Combinan estrategia con absoluta precisión legal y un entendimiento profundo del negocio."
                        </blockquote>
                        <div>
                            <cite className="not-italic text-lg font-medium text-white block mb-1">Grupo Empresarial</cite>
                            <span className="text-[#C6A87C] text-sm uppercase tracking-widest">Cliente Corporativo</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}