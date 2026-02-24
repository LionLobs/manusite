const sections = [
  { id: "inicio", label: "Início" },
  { id: "servicos", label: "Serviços" },
  { id: "portfolio", label: "Portfólio" },
  { id: "depoimentos", label: "Depoimentos" },
  { id: "sobre", label: "Sobre" },
  { id: "contato", label: "Contato" },
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const FooterSection = () => {
  return (
    <footer className="bg-[hsl(20_27%_1%)] pt-12 lg:pt-16 pb-6 border-t border-primary-dark/40 relative">
      {/* Top gold line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-10">
          {/* Logo Column */}
          <div className="text-foreground/45">
            <div className="mb-3">
              <div className="font-label text-xl font-bold text-gold-gradient">Manu Digital</div>
              <div className="font-accent italic text-[0.75rem] tracking-[0.2em] text-primary/60">
                Agência de Marketing Digital
              </div>
            </div>
            <div className="gold-divider-left" />
            <p className="text-sm leading-relaxed">
              Transformamos marcas em referências digitais. Estratégia, design e resultados que fazem a diferença no seu negócio.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-label text-[0.7rem] tracking-[0.25em] text-primary uppercase mb-3">Navegação</h4>
            <div className="gold-divider-left" />
            <ul className="space-y-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => scrollTo(s.id)}
                    className="text-foreground/45 font-body text-sm hover:text-primary transition-colors text-left"
                  >
                    → {s.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-label text-[0.7rem] tracking-[0.25em] text-primary uppercase mb-3">Contato</h4>
            <div className="gold-divider-left" />
            <div className="font-body text-sm text-foreground/45 space-y-2 leading-relaxed">
              <div>✉ contato@manudigital.com.br</div>
              <div>◎ WhatsApp: (00) 00000-0000</div>
              <div>◆ Instagram: @manudigital</div>
            </div>
            <button
              onClick={() => scrollTo("contato")}
              className="mt-4 bg-gradient-gold text-primary-foreground font-label font-semibold text-[0.75rem] tracking-[0.12em] uppercase px-5 py-2.5 shadow-[var(--shadow-gold)] hover:shadow-[var(--shadow-gold-hover)] transition-all duration-300"
            >
              Solicitar Orçamento
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="text-center pt-6 border-t border-primary/10 font-body text-[0.75rem] text-foreground/25 space-y-1">
          <p>&copy; 2026 Agência Manu Digital. Todos os direitos reservados.</p>
          <p>✦ Feito com excelência pela Agência Manu Digital ✦</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
