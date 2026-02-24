import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  { icon: "✦", title: "Logo & Identidade Visual", desc: "Criação de logotipo e identidade visual completa que transmite a essência da sua marca." },
  { icon: "◈", title: "Criativos para Redes Sociais", desc: "Artes profissionais e estratégicas para feed, stories e campanhas que engajam e convertem." },
  { icon: "◉", title: "Gerenciamento de Redes Sociais", desc: "Gestão completa do seu Instagram, Facebook e TikTok com estratégia e consistência." },
  { icon: "◆", title: "Consultoria de Marketing", desc: "Diagnóstico e planejamento estratégico para posicionar sua marca e alcançar resultados." },
  { icon: "▣", title: "Cartão de Visita Online", desc: "Cartão digital interativo com seus dados, links e redes sociais — moderno e profissional." },
  { icon: "◎", title: "Google para Negócios", desc: "Criação e otimização do seu perfil no Google Meu Negócio para aparecer nas buscas locais." },
  { icon: "◇", title: "Landing Page", desc: "Páginas de captura de alto impacto, otimizadas para converter visitantes em leads." },
  { icon: "◐", title: "Página de Vendas", desc: "Estrutura persuasiva e design premium para maximizar suas conversões e vendas online." },
  { icon: "◑", title: "Tráfego Pago", desc: "Campanhas no Google Ads, Meta Ads e TikTok Ads com foco em ROI e resultados mensuráveis." },
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="servicos" className="bg-brown-dark py-16 lg:py-24 relative">
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="section-label">O Que Fazemos</span>
          <div className="gold-divider" />
          <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight mb-4">
            Soluções Digitais<br />
            <span className="text-gold-gradient">Sob Medida para Você</span>
          </h2>
          <p className="font-accent italic text-primary/70 text-lg">
            Do branding ao tráfego pago — tudo que sua marca precisa para crescer com autoridade.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="border border-primary/20 bg-gradient-to-br from-accent to-background p-5 lg:p-7 hover:border-primary/60 hover:shadow-[var(--shadow-card)] hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="text-xl text-primary mb-3 group-hover:scale-110 transition-transform">{s.icon}</div>
              <h3 className="font-display text-base lg:text-lg text-foreground mb-2">{s.title}</h3>
              <div className="card-divider" />
              <p className="text-sm text-foreground/60 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10 lg:mt-12">
          <p className="font-accent italic text-primary/70 text-lg mb-4">
            Não sabe por onde começar? Fale com nossa equipe.
          </p>
          <button
            onClick={() => scrollTo("contato")}
            className="bg-gradient-gold bg-[length:200%_100%] text-primary-foreground font-label font-semibold text-[0.8rem] tracking-[0.12em] uppercase px-6 py-3 shadow-[var(--shadow-gold)] hover:bg-[position:100%_0] hover:-translate-y-0.5 transition-all duration-300"
          >
            Solicitar Orçamento
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
