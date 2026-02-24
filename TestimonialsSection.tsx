import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    text: "A Manu Digital transformou completamente minha presença online. Minha identidade visual ficou impecável, e em 3 meses triplicei meus seguidores e dobrei minha receita. Profissionalismo e dedicação em cada detalhe!",
    name: "Ana Paula Ferreira",
    role: "Mentora de Carreira",
    avatar: "A",
  },
  {
    text: "Contratei para criar meu site e gerenciar minhas redes sociais. O resultado superou todas as expectativas. Hoje recebo consultas diariamente pelo Google e Instagram. Investimento que se paga em semanas.",
    name: "Dr. Ricardo Almeida",
    role: "Advogado Tributarista",
    avatar: "R",
  },
  {
    text: "Minha clínica ganhou uma identidade visual de luxo que realmente reflete a qualidade dos meus serviços. As clientes chegam já encantadas pela marca antes mesmo de conhecer o espaço. Simplesmente incrível!",
    name: "Camila Esteves",
    role: "Clínica de Estética",
    avatar: "C",
  },
  {
    text: "O tráfego pago que a Manu Digital gerencia para minha loja reduziu meu custo por aquisição em 60% e aumentou as vendas em 4x. Equipe comprometida com resultados reais, não com promessas vazias.",
    name: "Marcos Oliveira",
    role: "Empresário — E-commerce",
    avatar: "M",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="depoimentos" className="bg-gradient-to-br from-accent via-background to-accent py-16 lg:py-24 relative">
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="section-label">Depoimentos</span>
          <div className="gold-divider" />
          <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight mb-4">
            O Que Nossos<br /><span className="text-gold-gradient">Clientes Dizem</span>
          </h2>
        </motion.div>

        <div className="max-w-[800px] mx-auto border border-primary/20 bg-accent/60 backdrop-blur-xl p-6 sm:p-10 text-center min-h-[350px] sm:min-h-[380px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
            >
              <div className="text-primary text-lg tracking-[0.2em] mb-4">★★★★★</div>
              <blockquote className="font-accent italic text-[clamp(1rem,2.5vw,1.35rem)] text-foreground leading-relaxed mb-6">
                "{testimonials[current].text}"
              </blockquote>
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center font-display font-bold text-primary-foreground text-lg">
                  {testimonials[current].avatar}
                </div>
                <div className="text-left">
                  <div className="font-display font-semibold text-foreground">{testimonials[current].name}</div>
                  <div className="font-label text-[0.6rem] tracking-[0.15em] text-primary uppercase">
                    {testimonials[current].role}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col items-center gap-4 mt-6">
          <div className="flex justify-center gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-sm transition-all duration-300 ${
                  i === current
                    ? "w-8 bg-gradient-to-r from-primary-dark to-primary"
                    : "w-2 bg-primary/30 hover:bg-primary/50"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)}
              className="w-10 h-10 border border-primary/30 text-primary hover:bg-primary/10 hover:border-primary transition-all flex items-center justify-center"
            >
              ←
            </button>
            <button
              onClick={() => setCurrent((c) => (c + 1) % testimonials.length)}
              className="w-10 h-10 border border-primary/30 text-primary hover:bg-primary/10 hover:border-primary transition-all flex items-center justify-center"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
