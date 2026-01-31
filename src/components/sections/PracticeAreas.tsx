import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const areas = [
    { id: "01", title: "Derecho Corporativo", desc: "Protección Empresarial Estratégica" },
    { id: "02", title: "Litigio Civil", desc: "Resolución de Disputas" },
    { id: "03", title: "Servicios Notariales", desc: "Confianza Certificada" },
    { id: "04", title: "Propiedad Intelectual", desc: "Defensa de Activos Intangibles" }
];

export function PracticeAreas() {
    return (
        <section id="practice-areas" className="py-32 bg-[#030303] text-white">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 border-b border-white/10 pb-8 flex justify-between items-end"
                >
                    <h2 className="text-4xl md:text-6xl font-display text-white">
                        Nuestra <span className="text-[#C6A87C] italic">Experiencia</span>
                    </h2>
                    <span className="hidden md:block text-zinc-500 uppercase tracking-widest text-sm">Áreas de Práctica</span>
                </motion.div>

                <div className="flex flex-col">
                    {areas.map((area, index) => (
                        <motion.div
                            key={area.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative border-b border-white/10 py-12 transition-colors duration-500 hover:bg-[#C6A87C]"
                        >
                            <div className="flex flex-col md:flex-row items-baseline md:items-center justify-between px-4">
                                <div className="flex items-baseline gap-8">
                                    <span className="text-sm font-mono text-[#C6A87C] group-hover:text-black/60 transition-colors">
                                        /{area.id}
                                    </span>
                                    <h3 className="text-3xl md:text-5xl font-display text-white group-hover:text-black transition-colors">
                                        {area.title}
                                    </h3>
                                </div>
                                
                                <div className="flex items-center gap-8 mt-4 md:mt-0">
                                    <span className="text-zinc-500 group-hover:text-black/70 uppercase tracking-widest text-xs transition-colors">
                                        {area.desc}
                                    </span>
                                    <ArrowUpRight className="w-6 h-6 text-[#C6A87C] group-hover:text-black transition-colors opacity-0 group-hover:opacity-100 transform group-hover:translate-x-2 group-hover:-translate-y-2 duration-300" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}