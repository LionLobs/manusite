import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import portfolioMentora from "@/assets/portfolio-mentora.webp";
import portfolioAdvogado from "@/assets/portfolio-advogado.webp";
import portfolioEstetica from "@/assets/portfolio-estetica.webp";

const portfolioItems = [
  {
    img: portfolioMentora,
    tag: "Mentora",
    title: "Autoridade Feminina",
    desc: "Identidade visual sofisticada para mentoras e coaches. Elegância, confiança e presença marcante que atrai clientes premium.",
    colors: ["#C9A84C", "#F5D78E", "#1A0A02"],
  },
  {
    img: portfolioAdvogado,
    tag: "Advogado",
    title: "Seriedade & Prestígio",
    desc: "Branding jurídico que transmite credibilidade e profissionalismo. Identidade que posiciona você como referência no mercado.",
    colors: ["#1B2A4A", "#C9A84C", "#F8F4EE"],
  },
  {
    img: portfolioEstetica,
    tag: "Estética",
    title: "Luxo & Beleza",
    desc: "Identidade visual para clínicas e profissionais de estética. Sofisticação que encanta e fideliza clientes exigentes.",
    colors: ["#B76E79", "#C9A84C", "#F8F4EE"],
  },
];

const siteItems = [
  {
    img: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80",
    type: "◈ Landing Page",
    title: "Conversão & Captação",
    desc: "Páginas focadas em converter visitantes em leads qualificados. Design estratégico com copywriting persuasivo.",
    tags: ["Alta Conversão", "Mobile First", "SEO Otimizado"],
  },
  {
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    type: "◆ Página de Vendas",
    title: "Venda com Autoridade",
    desc: "Estrutura completa de vendas com prova social, benefícios, garantias e CTA estratégicos para maximizar conversões.",
    tags: ["Copywriting", "Prova Social", "Alta Performance"],
  },
  {
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    type: "◇ Site Institucional",
    title: "Presença Digital Premium",
    desc: "Site completo que posiciona sua marca com profissionalismo, transmite credibilidade e gera confiança nos clientes.",
    tags: ["Branding", "Multi-página", "Responsivo"],
  },
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const PortfolioSection = () => {
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const inView1 = useInView(ref1, { once: true, margin: "-100px" });
  const inView2 = useInView(ref2, { once: true, margin: "-100px" });

  return (
    <>
      {/* Portfolio Identidade */}
      <section id="portfolio" className="bg-gradient-to-b from-brown-dark via-accent to-brown-dark py-16 lg:py-24">
        <div className="container" ref={ref1}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView1 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <span className="section-label">Portfólio</span>
            <div className="gold-divider" />
            <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight mb-4">
              Modelos de<br /><span className="text-gold-gradient">Identidade Visual</span>
            </h2>
            <p className="font-accent italic text-primary/70 text-lg">
              Cada marca tem uma história única. Veja como transformamos negócios em referências.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {portfolioItems.map((item, i) => (
              <motion.div
                key={item.tag}
                initial={{ opacity: 0, y: 30 }}
                animate={inView1 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-primary/20 bg-background overflow-hidden hover:border-primary/50 hover:shadow-[var(--shadow-card)] hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={item.img}
                    alt={`Identidade Visual ${item.tag}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/95" />
                  <div className="absolute top-3 left-3 bg-gradient-gold text-primary-foreground px-3 py-1.5 font-label text-[0.6rem] tracking-[0.2em] uppercase font-bold z-10">
                    {item.tag}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg text-foreground mb-2">{item.title}</h3>
                  <div className="card-divider" />
                  <p className="text-sm text-foreground/60 leading-relaxed mb-4">{item.desc}</p>
                  <div className="flex gap-2">
                    {item.colors.map((c) => (
                      <div key={c} className="w-5 h-5 rounded-full border border-primary/30" style={{ background: c }} />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => scrollTo("contato")}
              className="bg-gradient-gold bg-[length:200%_100%] text-primary-foreground font-label font-semibold text-[0.8rem] tracking-[0.12em] uppercase px-6 py-3 shadow-[var(--shadow-gold)] hover:bg-[position:100%_0] hover:-translate-y-0.5 transition-all duration-300"
            >
              Quero Minha Identidade Visual
            </button>
          </div>
        </div>
      </section>

      {/* Portfolio Sites */}
      <section className="bg-background py-16 lg:py-24 border-y border-primary/20">
        <div className="container" ref={ref2}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <span className="section-label">Portfólio</span>
            <div className="gold-divider" />
            <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight mb-4">
              Modelos de<br /><span className="text-gold-gradient">Sites & Páginas</span>
            </h2>
            <p className="font-accent italic text-primary/70 text-lg">
              Páginas que vendem, convertem e posicionam sua marca no digital.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {siteItems.map((item, i) => (
              <motion.div
                key={item.type}
                initial={{ opacity: 0, y: 30 }}
                animate={inView2 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-primary/15 bg-gradient-to-br from-secondary to-background overflow-hidden hover:border-primary/50 hover:shadow-[var(--shadow-card)] transition-all duration-300 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-background/30 to-background/90" />
                  <div className="absolute bottom-3 left-3 font-label text-[0.6rem] tracking-[0.2em] text-primary uppercase font-semibold z-10">
                    {item.type}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg text-foreground mb-2">{item.title}</h3>
                  <div className="card-divider" />
                  <p className="text-sm text-foreground/60 leading-relaxed mb-4">{item.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <span key={t} className="border border-primary/30 text-primary px-2.5 py-1 font-label text-[0.55rem] tracking-[0.1em] uppercase">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => scrollTo("contato")}
              className="bg-gradient-gold bg-[length:200%_100%] text-primary-foreground font-label font-semibold text-[0.8rem] tracking-[0.12em] uppercase px-6 py-3 shadow-[var(--shadow-gold)] hover:bg-[position:100%_0] hover:-translate-y-0.5 transition-all duration-300"
            >
              Quero Meu Site Profissional
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default PortfolioSection;
