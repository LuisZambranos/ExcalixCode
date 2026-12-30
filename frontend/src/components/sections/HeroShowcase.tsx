import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Lock,
  Monitor,
  Pause,
  Play,
  Smartphone,
} from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { trackEvent } from '../../utils/analytics';

const SLIDE_DURATION_MS = 5000;

const HeroShowcase = () => {
  const { projects } = useContent();

  const featuredProjects = useMemo(
    () =>
      [...projects]
        .filter((project) => project.visible && project.featuredInHero)
        .sort((a, b) => a.order - b.order),
    [projects]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mobileView, setMobileView] = useState<'desktop' | 'mobile'>('desktop');
  const [progressKey, setProgressKey] = useState(0);

  const total = featuredProjects.length;
  const activeProject = featuredProjects[activeIndex];
  const autoplayRunning = !isPaused && !isHovered && total > 1;

  useEffect(() => {
    if (!autoplayRunning) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
      setProgressKey((prev) => prev + 1);
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [autoplayRunning, total, progressKey]);

  if (!activeProject) {
    return null;
  }

  const goTo = (index: number) => {
    const normalized = (index + total) % total;
    setActiveIndex(normalized);
    setProgressKey((prev) => prev + 1);
  };

  const togglePause = () => {
    setIsPaused((prev) => !prev);
    setProgressKey((prev) => prev + 1);
  };

  const shortTitle = (title: string) => {
    if (title.length <= 18) return title;
    return `${title.split(' ').slice(0, 2).join(' ')}`;
  };

  return (
    <div
      className="relative w-full max-w-3xl mx-auto"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Selector PC / Móvil visible solo en pantallas pequeñas */}
      <div className="flex md:hidden items-center justify-center mb-3">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-excalix-dark/90 border border-white/10 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setMobileView('desktop')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
              mobileView === 'desktop'
                ? 'bg-excalix-white text-excalix-bg'
                : 'text-excalix-muted hover:text-excalix-white'
            }`}
          >
            <Monitor size={13} />
            PC
          </button>
          <button
            type="button"
            onClick={() => setMobileView('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
              mobileView === 'mobile'
                ? 'bg-excalix-white text-excalix-bg'
                : 'text-excalix-muted hover:text-excalix-white'
            }`}
          >
            <Smartphone size={13} />
            Móvil
          </button>
        </div>
      </div>

      {/* Área principal de mockups (Desktop + Móvil superpuesto en md+) */}
      <div className="relative md:pr-7 md:pb-5">
        {/* Resplandor dinámico según el gradiente del proyecto activo */}
        <div
          className={`pointer-events-none absolute -inset-1.5 md:-inset-2 bg-linear-to-r ${activeProject.gradient} rounded-3xl blur-2xl opacity-20 transition-all duration-700`}
        />

        {/* MOCKUP DESKTOP */}
        <div
          className={`relative rounded-xl bg-excalix-dark/95 border border-white/10 shadow-[0_20px_55px_rgba(0,0,0,0.65)] overflow-hidden backdrop-blur-xl ${
            mobileView === 'mobile' ? 'hidden md:block' : 'block'
          }`}
        >
          {/* Barra superior navegador macOS */}
          <div className="h-8 sm:h-9 bg-[#0D0D14] border-b border-white/10 flex items-center justify-between px-3 gap-2">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-mac-close" />
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-mac-min" />
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-mac-max" />
            </div>

            <div className="flex-1 max-w-xs sm:max-w-sm mx-auto">
              <div className="flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 rounded-md px-2.5 py-0.5 text-[10px] sm:text-[11px] font-mono text-excalix-muted truncate">
                <Lock size={10} className="text-excalix-success-light shrink-0" />
                <span className="truncate">{activeProject.displayUrl}</span>
              </div>
            </div>

            <a
              href={activeProject.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('project_click', { project: activeProject.title, location: 'hero_desktop' })}
              aria-label={`Visitar ${activeProject.title}`}
              className="flex items-center gap-1 text-[10px] font-medium text-excalix-muted hover:text-excalix-white transition-colors shrink-0"
            >
              <span className="hidden sm:inline">Abrir</span>
              <ExternalLink size={12} />
            </a>
          </div>

          {/* Pantalla Desktop con transición (16:9 para evitar recortes laterales) */}
          <div className="relative aspect-video bg-excalix-bg overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="relative w-full h-full"
              >
                <img
                  src={activeProject.desktopImage}
                  alt={`Vista de escritorio de ${activeProject.title}`}
                  className="w-full h-full object-cover object-top"
                />

                {/* Degradado inferior sutil para legibilidad de etiqueta */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-excalix-bg/90 via-excalix-bg/40 to-transparent" />

                {/* Badge compacto de proyecto y categoría */}
                <div className="absolute bottom-2.5 left-3 sm:bottom-3 sm:left-3.5 right-3 sm:right-auto md:max-w-[65%] flex flex-col items-start gap-0.5">
                  <span className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-excalix-bg/85 border border-white/15 text-excalix-purple backdrop-blur-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-excalix-success-light" />
                    {activeProject.category}
                  </span>
                  <p className="font-['Space_Grotesk'] text-xs sm:text-sm font-bold text-excalix-white drop-shadow-md truncate max-w-full">
                    {activeProject.title}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* MOCKUP iPhone 15/16 Pro fino (superpuesto abajo a la derecha en md+) */}
        <div
          className={`${
            mobileView === 'mobile'
              ? 'flex justify-center md:block'
              : 'hidden md:block'
          } md:absolute md:right-0 md:bottom-0 md:w-[148px] lg:w-[168px] z-20`}
        >
          <div className="relative w-[185px] md:w-full rounded-[1.6rem] bg-[#0B0B11] p-1.5 border border-white/20 shadow-[0_18px_45px_rgba(0,0,0,0.85)] ring-1 ring-white/5">
            {/* Dynamic Island */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-12 h-3 rounded-full bg-black z-30 flex items-center justify-end pr-1">
              <span className="w-1 h-1 rounded-full bg-[#1C1C28]" />
            </div>

            {/* Pantalla interna del iPhone */}
            <div className="relative aspect-[9/19] rounded-[1.25rem] overflow-hidden bg-excalix-bg border border-white/10">
              {/* Barra de estado fina */}
              <div className="absolute top-0 inset-x-0 z-20 h-6 px-3 pt-0.5 flex items-center justify-between text-[8px] font-semibold text-white/90 bg-linear-to-b from-black/70 to-transparent">
                <span>9:41</span>
                <span className="w-3 h-1.5 rounded-[2px] border border-white/70 flex items-center px-[1px]">
                  <span className="w-full h-0.5 bg-excalix-success-light rounded-[1px]" />
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeProject.id}-mobile`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="relative w-full h-full"
                >
                  <img
                    src={activeProject.mobileImage ?? activeProject.desktopImage}
                    alt={`Vista móvil de ${activeProject.title}`}
                    className={`w-full h-full object-cover ${
                      activeProject.mobileImage ? 'object-top' : 'object-left-top'
                    }`}
                  />

                  {/* Barra Safari iOS sutil + home indicator */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-black/80 via-black/35 to-transparent" />
                  <a
                    href={activeProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('project_click', { project: activeProject.title, location: 'hero_mobile' })}
                    className="absolute bottom-3.5 inset-x-2.5 flex items-center justify-center gap-1 rounded-full bg-white/15 border border-white/20 backdrop-blur-md px-2 py-1 text-[8px] font-medium text-white truncate hover:bg-white/25 transition-colors"
                  >
                    <Lock size={7} className="text-excalix-success-light shrink-0" />
                    <span className="truncate">{activeProject.displayUrl}</span>
                  </a>
                  <span className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 w-12 h-1 rounded-full bg-white/40" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Controles interactivos inferiores compactos */}
      <div className="mt-4 md:mt-2.5 flex flex-col sm:flex-row items-center justify-between gap-2.5">
        {/* Pestañas por proyecto con micro-barra de progreso */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 w-full sm:w-auto">
          {featuredProjects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => goTo(index)}
                className={`relative overflow-hidden px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-excalix-dark text-excalix-white border-excalix-purple/70 shadow-[0_0_12px_rgba(138,43,226,0.25)]'
                    : 'bg-excalix-dark/50 text-excalix-muted border-white/10 hover:text-excalix-white hover:border-white/25'
                }`}
              >
                <span className="relative z-10">{shortTitle(project.title)}</span>
                {isActive && (
                  <motion.span
                    key={`${project.id}-${progressKey}-${autoplayRunning ? 'run' : 'stop'}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: autoplayRunning ? 1 : 0 }}
                    transition={{
                      duration: autoplayRunning ? SLIDE_DURATION_MS / 1000 : 0.2,
                      ease: 'linear',
                    }}
                    className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-linear-to-r from-excalix-purple via-excalix-fuchsia to-excalix-orange"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Botones Anterior / Pausa / Siguiente */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Proyecto anterior"
            className="w-7 h-7 rounded-md flex items-center justify-center bg-excalix-dark/80 border border-white/10 text-excalix-muted hover:text-excalix-white hover:border-white/30 transition-colors cursor-pointer"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            onClick={togglePause}
            aria-label={isPaused ? 'Reanudar rotación' : 'Pausar rotación'}
            className="w-7 h-7 rounded-md flex items-center justify-center bg-excalix-dark/80 border border-white/10 text-excalix-muted hover:text-excalix-white hover:border-white/30 transition-colors cursor-pointer"
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
          </button>
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Siguiente proyecto"
            className="w-7 h-7 rounded-md flex items-center justify-center bg-excalix-dark/80 border border-white/10 text-excalix-muted hover:text-excalix-white hover:border-white/30 transition-colors cursor-pointer"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroShowcase;
