import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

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

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      // Detect active section
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 hidden lg:block ${
          scrolled
            ? "bg-background/95 backdrop-blur-xl border-b border-primary/20 py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="container flex items-center justify-between">
          <button onClick={() => scrollTo("inicio")} className="flex flex-col items-start">
            <span className="font-label text-lg font-bold text-gold-gradient">Manu Digital</span>
            <span className="font-accent italic text-[0.65rem] tracking-[0.25em] text-primary/60">
              Agência de Marketing
            </span>
          </button>
          <ul className="flex gap-8">
            {sections.map((s) => (
              <li key={s.id}>
                <button
                  onClick={() => scrollTo(s.id)}
                  className={`font-label text-[0.75rem] tracking-[0.12em] uppercase relative transition-colors ${
                    activeSection === s.id ? "text-primary-light" : "text-primary"
                  } hover:text-primary-light after:content-[''] after:absolute after:bottom-[-0.5rem] after:left-0 after:h-[1px] after:bg-gradient-to-r after:from-primary after:to-primary-light after:transition-all after:duration-300 ${
                    activeSection === s.id ? "after:w-full" : "after:w-0 hover:after:w-full"
                  }`}
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => scrollTo("contato")}
            className="bg-gradient-gold bg-[length:200%_100%] text-primary-foreground font-label font-semibold text-[0.85rem] tracking-[0.12em] uppercase px-6 py-3 shadow-[var(--shadow-gold)] hover:bg-[position:100%_0] hover:-translate-y-0.5 hover:shadow-[var(--shadow-gold-hover)] transition-all duration-300"
          >
            Fale Conosco
          </button>
        </div>
      </nav>

      {/* Mobile Tab Navigation - Fixed Top */}
      <nav className="fixed top-0 left-0 right-0 z-50 lg:hidden bg-background/95 backdrop-blur-xl border-b border-primary/20">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => scrollTo("inicio")} className="flex flex-col items-start">
            <span className="font-label text-sm font-bold text-gold-gradient">Manu Digital</span>
            <span className="font-accent italic text-[0.55rem] tracking-[0.2em] text-primary/60">
              Agência de Marketing
            </span>
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-[5px] p-2"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[2px] bg-primary transition-colors"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-6 h-[2px] bg-primary"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[2px] bg-primary transition-colors"
            />
          </button>
        </div>

        {/* Scrollable tab bar */}
        <div className="flex overflow-x-auto scrollbar-none border-t border-primary/10">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className={`flex-shrink-0 px-4 py-2.5 font-label text-[0.6rem] tracking-[0.15em] uppercase whitespace-nowrap transition-all relative ${
                activeSection === s.id
                  ? "text-primary-light"
                  : "text-primary/60"
              }`}
            >
              {s.label}
              {activeSection === s.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-primary-dark via-primary to-primary-light"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Full-screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-6 lg:hidden"
          >
            {sections.map((s, i) => (
              <motion.button
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => { scrollTo(s.id); setMenuOpen(false); }}
                className="font-label text-lg tracking-[0.2em] uppercase text-primary hover:text-primary-light transition-colors"
              >
                {s.label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => { scrollTo("contato"); setMenuOpen(false); }}
              className="mt-4 bg-gradient-gold text-primary-foreground font-label font-semibold text-sm tracking-[0.12em] uppercase px-8 py-3 shadow-[var(--shadow-gold)]"
            >
              Fale Conosco
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
