import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Quanto tempo leva para criar uma identidade visual completa?",
    a: "O prazo médio para criação de uma identidade visual completa é de 7 a 15 dias úteis, dependendo da complexidade do projeto. Trabalhamos com um processo estruturado: briefing detalhado, pesquisa de mercado, apresentação de conceitos e refinamentos até a aprovação final.",
  },
  {
    q: "Como funciona o gerenciamento de redes sociais?",
    a: "Nosso gerenciamento é completo: criamos o calendário editorial mensal, desenvolvemos os criativos (artes e textos), fazemos as publicações nos horários estratégicos, respondemos comentários e mensagens, e entregamos relatórios mensais de desempenho.",
  },
  {
    q: "Qual o investimento mínimo para tráfego pago?",
    a: "Recomendamos um investimento mínimo de R$ 500/mês em mídia. Trabalhamos com estratégias personalizadas para cada orçamento, sempre focando em maximizar o retorno sobre investimento (ROI).",
  },
  {
    q: "Vocês atendem empresas de qualquer segmento?",
    a: "Sim! Atendemos negócios de todos os segmentos: saúde, beleza, jurídico, educação, e-commerce, gastronomia, imobiliário e muito mais. Nossa experiência diversificada nos permite entender as particularidades de cada mercado.",
  },
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="container" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label">FAQ</span>
            <div className="gold-divider-left" />
            <h2 className="font-display text-[clamp(1.6rem,3.5vw,2.8rem)] leading-tight mb-4">
              Perguntas<br /><span className="text-gold-gradient">Frequentes</span>
            </h2>
            <p className="text-[0.95rem] text-foreground/60 leading-relaxed mb-6">
              Ainda tem dúvidas? Nossa equipe está pronta para responder todas as suas perguntas.
            </p>
            <button
              onClick={() => scrollTo("contato")}
              className="border border-primary text-primary font-label font-semibold text-[0.8rem] tracking-[0.12em] uppercase px-6 py-3 hover:bg-gradient-gold hover:text-primary-foreground hover:border-transparent hover:shadow-[var(--shadow-gold)] transition-all duration-300"
            >
              Falar com Especialista
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-3"
          >
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`border transition-all duration-300 ${
                  openIndex === i
                    ? "border-primary/50 bg-accent/60"
                    : "border-primary/15 bg-background/40"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 lg:p-5 text-left"
                >
                  <span className={`font-display font-semibold text-[0.9rem] lg:text-[0.95rem] transition-colors ${openIndex === i ? "text-primary-light" : "text-foreground"}`}>
                    {faq.q}
                  </span>
                  <span className={`flex-shrink-0 w-6 h-6 border border-primary/40 flex items-center justify-center text-primary text-xs ml-3 transition-transform duration-300 ${openIndex === i ? "rotate-45" : ""}`}>
                    +
                  </span>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 lg:px-5 pb-4 lg:pb-5 pt-2 text-sm text-foreground/65 leading-relaxed border-t border-primary/10">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
