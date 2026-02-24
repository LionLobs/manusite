import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const serviceOptions = [
  { value: "", label: "Selecione um serviço" },
  { value: "logo", label: "Logo & Identidade Visual" },
  { value: "social", label: "Gerenciamento de Redes Sociais" },
  { value: "criativos", label: "Criativos para Redes Sociais" },
  { value: "consultoria", label: "Consultoria de Marketing" },
  { value: "cartao", label: "Cartão de Visita Online" },
  { value: "google", label: "Google para Negócios" },
  { value: "landing", label: "Landing Page" },
  { value: "vendas", label: "Página de Vendas" },
  { value: "trafego", label: "Tráfego Pago" },
  { value: "outro", label: "Outro" },
];

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const inputClasses =
    "w-full bg-accent/80 border border-primary/30 text-foreground font-body px-4 py-3 text-sm placeholder:text-foreground/35 focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_hsl(var(--gold)/0.15)] transition-all";
  const labelClasses = "block mb-2 font-label text-[0.65rem] tracking-[0.2em] text-primary uppercase";

  return (
    <section id="contato" className="bg-gradient-to-br from-accent via-brown-surface to-accent py-16 lg:py-24 relative border-y border-primary/20">
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="section-label">Contato</span>
          <div className="gold-divider" />
          <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight mb-4">
            Vamos Construir<br /><span className="text-gold-gradient">Sua Marca Juntos?</span>
          </h2>
          <p className="font-accent italic text-primary/70 text-lg">
            Preencha o formulário e nossa equipe entrará em contato em até 24 horas.
          </p>
        </motion.div>

        {!submitted ? (
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="max-w-[800px] mx-auto p-5 sm:p-8 lg:p-10 bg-background/85 border border-primary/40 backdrop-blur-xl shadow-[0_20px_80px_rgba(0,0,0,0.5),inset_0_1px_0_hsl(var(--gold)/0.2)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelClasses}>Nome Completo *</label>
                <input type="text" placeholder="Seu nome" required className={inputClasses} />
              </div>
              <div>
                <label className={labelClasses}>WhatsApp *</label>
                <input type="tel" placeholder="(00) 00000-0000" required className={inputClasses} />
              </div>
            </div>
            <div className="mb-4">
              <label className={labelClasses}>E-mail *</label>
              <input type="email" placeholder="seu@email.com" required className={inputClasses} />
            </div>
            <div className="mb-4">
              <label className={labelClasses}>Serviço de Interesse *</label>
              <select required className={inputClasses}>
                {serviceOptions.map((o) => (
                  <option key={o.value} value={o.value} className="bg-accent text-foreground">
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-6">
              <label className={labelClasses}>Conte-nos sobre seu negócio</label>
              <textarea rows={4} placeholder="Descreva seu negócio e objetivos..." className={inputClasses} />
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-gold bg-[length:200%_100%] text-primary-foreground font-label font-semibold text-[0.85rem] tracking-[0.12em] uppercase py-4 shadow-[var(--shadow-gold)] hover:bg-[position:100%_0] hover:shadow-[var(--shadow-gold-hover)] transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">Solicitar Orçamento Gratuito</span>
              <div className="absolute top-0 -left-full w-[60%] h-full bg-gradient-to-r from-transparent via-foreground/30 to-transparent group-hover:left-[150%] transition-all duration-700" />
            </button>
            <p className="text-center font-body text-[0.75rem] text-foreground/35 mt-4">
              Seus dados estão seguros. Não enviamos spam.
            </p>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="text-5xl text-primary mb-4">✦</div>
            <h3 className="font-display text-2xl text-foreground mb-2">Mensagem Enviada!</h3>
            <p className="font-accent italic text-primary/80 text-lg">Nossa equipe entrará em contato em breve.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ContactSection;
