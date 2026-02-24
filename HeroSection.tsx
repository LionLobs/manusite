import { motion } from "framer-motion";
import ParticleCanvas from "./ParticleCanvas";

const stats = [
  { number: "200+", label: "Clientes Atendidos" },
  { number: "5 anos", label: "De Experiência" },
  { number: "98%", label: "Satisfação" },
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-28 lg:pt-20">
      <ParticleCanvas />
      <div className="relative z-10 text-center max-w-[900px] mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">Agência de Marketing Digital</span>
          <h1 className="font-display text-[clamp(2.2rem,7vw,5.5rem)] font-bold mb-4 leading-[1.1]">
            Sua Marca Merece<br />
            <span className="text-gold-gradient">Ser Lembrada.</span>
          </h1>
          <p className="font-accent italic text-[clamp(1rem,2.5vw,1.6rem)] text-primary mb-4 tracking-wide">
            Identidade visual que posiciona. Presença digital que converte.
          </p>
          <div className="gold-divider" />
          <p className="text-[clamp(0.85rem,1.8vw,1.05rem)] text-foreground/75 leading-relaxed mb-8 max-w-[700px] mx-auto">
            No mercado digital, quem não é visto não é lembrado. Construímos marcas que comunicam autoridade, geram confiança e transformam seguidores em clientes.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 lg:mb-16"
        >
          <button
            onClick={() => scrollTo("contato")}
            className="bg-gradient-gold bg-[length:200%_100%] text-primary-foreground font-label font-semibold text-[0.8rem] tracking-[0.12em] uppercase px-6 py-3.5 shadow-[var(--shadow-gold)] hover:bg-[position:100%_0] hover:-translate-y-0.5 hover:shadow-[var(--shadow-gold-hover)] transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10">Quero Transformar Minha Marca</span>
            <div className="absolute top-0 -left-full w-[60%] h-full bg-gradient-to-r from-transparent via-foreground/30 to-transparent group-hover:left-[150%] transition-all duration-700" />
          </button>
          <button
            onClick={() => scrollTo("servicos")}
            className="border border-primary text-primary font-label font-semibold text-[0.8rem] tracking-[0.12em] uppercase px-6 py-3.5 hover:bg-gradient-gold hover:text-primary-foreground hover:border-transparent hover:shadow-[var(--shadow-gold)] transition-all duration-300"
          >
            Conheça Nossos Serviços
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="grid grid-cols-3 gap-4 sm:gap-8 max-w-[500px] mx-auto"
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-[clamp(1.2rem,3vw,1.8rem)] font-black text-gold-gradient mb-1">
                {s.number}
              </div>
              <div className="font-label text-[0.55rem] sm:text-[0.6rem] tracking-[0.2em] text-primary/60 uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-10">
        <span className="font-label text-[0.55rem] tracking-[0.2em] text-primary uppercase">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-primary to-transparent animate-[scrollDown_1.8s_ease-in-out_infinite]" />
      </div>
    </section>
  );
};

export default HeroSection;
