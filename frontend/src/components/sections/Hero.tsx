import { useEffect, useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { useContent } from '../../context/ContentContext';
import { trackEvent } from '../../utils/analytics';
import HeroShowcase from './HeroShowcase';

const name = 'Excalix-Code';
const role = 'software-solutions';

const Hero = () => {
  // Efecto de escritura: primero el nombre, luego el rol; pausa y reinicia
  const [count, setCount] = useState(0);
  const total = name.length + role.length;

  useEffect(() => {
    const delay = count >= total ? 2500 : 90;
    const timer = setTimeout(() => setCount(count >= total ? 0 : count + 1), delay);
    return () => clearTimeout(timer);
  }, [count, total]);

  const typedName = name.slice(0, count);
  const typedRole = count > name.length ? role.slice(0, count - name.length) : '';

  const { scrollToSection } = useSmoothScroll();
  const { siteConfig, pricing, getWhatsAppUrl } = useContent();

  const startingPrice =
    [...pricing]
      .filter((plan) => plan.visible)
      .sort((a, b) => a.order - b.order)[0]?.priceFrom ?? '$59.990';

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="inicio"
      className="relative max-w-7xl mx-auto px-6 pt-28 md:pt-32 pb-16 md:pb-24 flex flex-col items-center text-center z-10"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full flex flex-col items-center"
      >
        {/* Tag superior estilo terminal */}
        <motion.div variants={itemVariants} className="mb-6">
          <div className="relative inline-block group">
            <div className="absolute -inset-0.5 bg-linear-to-r from-excalix-purple via-excalix-fuchsia to-excalix-orange rounded-lg blur-sm opacity-30 group-hover:opacity-60 transition duration-500"></div>

            <div className="relative flex items-center gap-3 bg-excalix-dark/90 border border-white/10 rounded-lg px-4 py-2.5 backdrop-blur-md select-none">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-mac-close"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-mac-min"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-mac-max"></span>
              </div>

              <div className="w-px h-4 bg-white/10"></div>

              <div className="font-mono text-xs sm:text-sm md:text-base flex items-center min-w-[14.5rem] sm:min-w-[20rem] text-left">
                <span className="text-excalix-success-light font-bold">~</span>
                <span className="text-excalix-muted/60 mx-1.5">/</span>
                <span className="text-excalix-purple font-semibold">{typedName}</span>
                {typedName.length === name.length && (
                  <span className="text-excalix-muted/60 mx-1.5">/</span>
                )}
                <span className="text-excalix-orange font-semibold">{typedRole}</span>
                <span className="cursor-blink inline-block w-2 h-4 sm:h-5 ml-1 rounded-xs bg-linear-to-b from-excalix-fuchsia to-excalix-orange"></span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Titular principal orientado a negocio */}
        <motion.h1
          variants={itemVariants}
          className="font-['Space_Grotesk'] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-excalix-white leading-[1.05] tracking-tight max-w-4xl mb-5 drop-shadow-lg"
        >
          Páginas web y sistemas <br className="hidden sm:block" />
          que venden,{' '}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-excalix-purple via-excalix-fuchsia to-excalix-orange">
            desde {startingPrice}
          </span>
        </motion.h1>

        {/* Subtítulo concreto */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg text-excalix-muted leading-relaxed max-w-2xl mb-7"
        >
          Diseñamos y programamos la web o el sistema a medida de tu negocio, con
          WhatsApp, panel para editarla y lista para salir en Google.
        </motion.p>

        {/* Doble CTA */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto mb-5"
        >
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'hero' })}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-excalix-white text-excalix-bg font-bold py-3.5 px-7 rounded-xl transition-all duration-300 shadow-[0_0_25px_rgba(255,107,0,0.35)] hover:shadow-[0_0_32px_rgba(217,70,239,0.55)] hover:scale-[1.03] active:scale-95"
          >
            <span>Pedir borrador gratis</span>
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <button
            type="button"
            onClick={() => scrollToSection('proyectos')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-excalix-dark/85 text-excalix-white font-semibold py-3.5 px-7 rounded-xl border border-white/15 hover:border-excalix-purple/70 hover:bg-excalix-dark transition-all duration-300 cursor-pointer"
          >
            Ver proyectos
          </button>
        </motion.div>

        {/* Micro-barra de confianza */}
        <motion.div variants={itemVariants} className="mb-10 md:mb-12">
          <p className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-xs sm:text-sm text-excalix-muted bg-excalix-dark/70 border border-white/10 rounded-full px-4 py-2 backdrop-blur-md">
            <span className="font-semibold text-excalix-white">
              {siteConfig.heroHook}.
            </span>
            <span>{siteConfig.paymentTerms}.</span>
          </p>
        </motion.div>

        {/* Showcase Dual PC + Móvil sin scroll */}
        <motion.div variants={itemVariants} className="w-full">
          <HeroShowcase />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
