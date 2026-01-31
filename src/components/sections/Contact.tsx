import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
    return (
        <section id="contact" className="py-24 bg-[#030303] text-white relative border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Info */}
                    <div>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-display mb-12"
                        >
                            Hablemos de su <br/><span className="text-[#C6A87C] italic">Defensa</span>
                        </motion.h2>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="text-lg font-medium mb-2">Ubicación</h4>
                                    <p className="text-zinc-400">Calle Reforma 123, Centro Histórico<br/>Oaxaca de Juárez, OAX 68000</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="text-lg font-medium mb-2">Teléfono</h4>
                                    <p className="text-zinc-400">+52 951 000 0000</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Mail className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="text-lg font-medium mb-2">Email</h4>
                                    <p className="text-zinc-400">contacto@despachomba.mx</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="h-[400px] bg-zinc-900 rounded-none overflow-hidden border border-white/10"
                    >
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3813.676766752766!2d-96.72658368568864!3d17.06349691583687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85c72239c0a63547%3A0x6c6e73c88017506!2sOaxaca%20de%20Ju%C3%A1rez%2C%20Oax.!5e0!3m2!1sen!2smx!4v1645564852123!5m2!1sen!2smx" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy" 
                            className="grayscale invert contrast-125 brightness-75"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}