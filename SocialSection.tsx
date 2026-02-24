import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socials = [
  {
    icon: "📷", name: "Instagram", handle: "@manudigital",
    desc: "Conteúdo diário sobre marketing, design e estratégias digitais.",
    gradient: "from-[#f09433] via-[#dc2743] to-[#bc1888]",
    link: "https://instagram.com",
  },
  {
    icon: "f", name: "Facebook", handle: "Manu Digital",
    desc: "Novidades, cases de sucesso e conteúdo exclusivo para empreendedores.",
    gradient: "from-[#1877F2] to-[#0d5ecc]",
    link: "https://facebook.com",
  },
  {
    icon: "G", name: "Google Meu Negócio", handle: "Agência Manu Digital",
    desc: "Avaliações reais de clientes satisfeitos. Encontre-nos no Google.",
    gradient: "from-[#4285F4] via-[#34A853] to-[#EA4335]",
    link: "https://google.com",
  },
  {
    icon: "♪", name: "TikTok", handle: "@manudigital",
    desc: "Dicas rápidas de marketing, tendências e bastidores da agência.",
    gradient: "from-[#010101] to-[#69C9D0]",
    link: "https://tiktok.com",
  },
];

const SocialSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-gradient-to-b from-background via-accent to-background py-16 lg:py-24 border-t border-primary/20">
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="section-label">Redes Sociais</span>
          <div className="gold-divider" />
          <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight mb-4">
            Nos Siga nas<br /><span className="text-gold-gradient">Redes Sociais</span>
          </h2>
          <p className="font-accent italic text-primary/70 text-lg">
            Conteúdo diário para transformar seu negócio no digital.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {socials.map((s, i) => (
            <motion.a
              key={s.name}
              href={s.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-4 lg:p-5 text-center border border-primary/20 bg-background hover:border-primary/50 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-300 block no-underline group"
            >
              <div className={`w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-gradient-to-br ${s.gradient} flex items-center justify-center mx-auto mb-3 text-foreground text-xl lg:text-2xl`}>
                {s.icon}
              </div>
              <h3 className="font-display text-sm lg:text-base text-foreground mb-1">{s.name}</h3>
              <div className="font-label text-[0.55rem] lg:text-[0.6rem] tracking-[0.15em] text-primary uppercase mb-2">{s.handle}</div>
              <div className="card-divider mx-auto" />
              <p className="text-[0.75rem] text-foreground/50 leading-snug mb-3 mt-2">{s.desc}</p>
              <div className="inline-block px-3 py-1.5 border border-primary/30 text-primary font-label text-[0.6rem] tracking-[0.1em] uppercase group-hover:bg-primary/10 group-hover:border-primary transition-all">
                Seguir →
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialSection;
