import {
    Navbar,
    Hero,
    PracticeAreas,
    Testimonials,
    Contact,
    Footer
} from "@/components/sections";
import {
    WhatsAppFloat,
    StickyCallBar,
    AccessibilityMenu,
    ThemeToggle,
    CustomCursor
} from "@/components/features";
import { TextReveal } from "@/components/ui/TextReveal";

function App() {
    return (
        <main className="bg-[#030303] text-white relative">
            {/* Noise Texture Overlay */}
            <div className="noise-bg" />

            <Navbar />
            <Hero />
            
            {/* Text Reveal Interlude */}
            <section className="py-24 px-4 container mx-auto">
                 <TextReveal className="text-2xl md:text-4xl font-display text-[#C6A87C] leading-relaxed max-w-4xl mx-auto text-center">
                    La justicia no es solo un resultado, es un proceso de precisión estratégica.
                 </TextReveal>
            </section>

            <PracticeAreas />
            <Testimonials />
            <Contact />
            <Footer />

            {/* Floating Widgets */}
            <WhatsAppFloat />
            <StickyCallBar />
            <AccessibilityMenu />
            <CustomCursor />
        </main>
    );
}