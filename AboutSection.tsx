import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import aboutImg from "@/assets/about-agency.webp";

const values = [
  { icon: "◆", title: "Estratégia", desc: "Cada ação é planejada com base em dados e objetivos claros." },
  { icon: "◈", title: "Criatividade", desc: "Design e conteúdo que se destacam em um mercado saturado." },
  { icon: "◉", title: "Resultados", desc: "Métricas reais que comprovam o crescimento do seu negócio." },
  { icon: "✦", title: "Dedicação", desc: "Tratamos cada cliente como se fosse nosso único projeto." },
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sobre" className="bg-gradient-to-b from-background to-secondary py-16 lg:py-24">
      <div className="container" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative border border-primary/20 overflow-hidden"
          >
            <img src={aboutImg} alt="Equipe Agência Manu Digital" className="w-full h-auto" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-br from-background/40 to-transparent" />
            <div className="hidden lg:block absolute -bottom-6 -right-6 w-40 p-6 bg-gradient-gold text-primary-foreground text-center">
              <div className="font-display font-black text-4xl leading-none">5+</div>
              <div className="font-label text-[0.6rem] tracking-[0.2em] uppercase font-bold mt-1">Anos de<br />Experiência</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="section-label">Sobre Nós</span>
            <div className="gold-divider-left" />
            <h2 className="font-display text-[clamp(1.6rem,3.5vw,2.8rem)] leading-tight mb-4">
              Somos a Agência que<br /><span className="text-gold-gradient">Transforma Marcas</span>
            </h2>
            <p className="text-[0.95rem] text-foreground/75 leading-relaxed mb-4">
              A <strong className="text-primary">Agência Manu Digital</strong> nasceu da paixão por criar marcas que comunicam, convencem e convertem. Com mais de 5 anos de experiência, já transformamos centenas de negócios em referências digitais.
            </p>
            <p className="text-[0.95rem] text-foreground/75 leading-relaxed mb-6">
              Nossa missão é simples: fazer com que sua marca seja vista, lembrada e escolhida. Combinamos estratégia, design e tecnologia para entregar resultados reais e mensuráveis.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {values.map((v) => (
                <div key={v.title} className="border border-primary/15 bg-accent/40 p-4 hover:border-primary/50 transition-all">
                  <div className="text-primary text-base mb-2">{v.icon}</div>
                  <div className="font-display font-semibold text-sm text-foreground mb-1">{v.title}</div>
                  <div className="font-body text-[0.75rem] text-foreground/50 leading-snug">{v.desc}</div>
                </div>
              ))}
            </div>

            <button
              onClick={() => scrollTo("contato")}
              className="bg-gradient-gold bg-[length:200%_100%] text-primary-foreground font-label font-semibold text-[0.8rem] tracking-[0.12em] uppercase px-6 py-3 shadow-[var(--shadow-gold)] hover:bg-[position:100%_0] hover:-translate-y-0.5 transition-all duration-300"
            >
              Trabalhe Conosco
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
