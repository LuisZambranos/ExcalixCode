import { ArrowUp } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { trackEvent } from '../../utils/analytics';

const Footer = () => {
  const { siteConfig, getWhatsAppUrl } = useContent();
  const { scrollToSection } = useSmoothScroll();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-excalix-bg border-t border-excalix-border pt-16 pb-10 px-6 z-10 overflow-hidden">
      {/* Resplandor de fondo sutil */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[220px] bg-excalix-purple/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto">
        {/* Bloque SEO / IA: En resumen */}
        <div className="rounded-2xl bg-excalix-dark/65 border border-white/10 p-6 sm:p-8 mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-excalix-purple mb-2">
            En resumen
          </p>
          <p className="text-sm sm:text-base text-excalix-muted leading-relaxed max-w-4xl">
            <strong className="text-excalix-white">Excalix Code</strong> es un estudio de desarrollo web y software en{' '}
            <strong className="text-excalix-white">{siteConfig.location}</strong> que atiende negocios en{' '}
            <strong className="text-excalix-white">{siteConfig.coverage}</strong>. Hacemos páginas web rápidas desde{' '}
            <strong className="text-excalix-white">$59.990 CLP</strong>, webs pyme con panel autoadministrable desde{' '}
            <strong className="text-excalix-white">$119.990 CLP</strong>, tiendas online/reservas y sistemas a medida desde{' '}
            <strong className="text-excalix-white">$250.000 CLP</strong>. Cada proyecto se programa con código propio, y el dominio y el código quedan a nombre del cliente.
          </p>
        </div>

        {/* Columnas principales */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Columna 1: Marca y redes */}
          <div className="flex flex-col gap-4">
            <div className="text-2xl font-['Space_Grotesk'] font-extrabold text-excalix-white tracking-wider">
              {siteConfig.brandName}{' '}
              <span className="text-excalix-purple">{siteConfig.brandHighlight}</span>
            </div>
            <p className="text-excalix-muted text-sm leading-relaxed max-w-xs">
              Páginas web, tiendas online y sistemas a medida para negocios que quieren vender más y automatizar procesos.
            </p>
            <p className="text-excalix-muted/80 text-xs">
              {siteConfig.location} · {siteConfig.coverage}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Excalix Code"
                className="w-10 h-10 rounded-full bg-excalix-white/5 border border-excalix-border flex items-center justify-center text-excalix-white hover:bg-excalix-purple hover:border-excalix-purple transition-all duration-300"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17A5.1 5.1 0 0 0 19 4.8a5.3 5.3 0 0 0-.1-3.2s-1.2-.38-3.9 1.45a13.3 13.3 0 0 0-7 0C5.3 1.2 4.1 1.6 4.1 1.6a5.3 5.3 0 0 0-.1 3.2A5.1 5.1 0 0 0 2 9.8c0 5.77 3.35 6.79 6.5 7.17A4.8 4.8 0 0 0 7.5 20v2" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>

              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Excalix Code"
                className="w-10 h-10 rounded-full bg-excalix-white/5 border border-excalix-border flex items-center justify-center text-excalix-white hover:bg-excalix-purple hover:border-excalix-purple transition-all duration-300"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>

              {Boolean(siteConfig.socials.instagram) && (
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Excalix Code"
                  className="w-10 h-10 rounded-full bg-excalix-white/5 border border-excalix-border flex items-center justify-center text-excalix-white hover:bg-excalix-purple hover:border-excalix-purple transition-all duration-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Columna 2: Servicios */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-excalix-white mb-4">
              Servicios
            </h4>
            <ul className="space-y-2.5 text-sm text-excalix-muted">
              <li>
                <button type="button" onClick={() => scrollToSection('precios')} className="hover:text-excalix-white transition-colors cursor-pointer">
                  Landing / Web Rápida
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('precios')} className="hover:text-excalix-white transition-colors cursor-pointer">
                  Web Pyme con Panel
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('precios')} className="hover:text-excalix-white transition-colors cursor-pointer">
                  Tiendas Online / Reservas
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('precios')} className="hover:text-excalix-white transition-colors cursor-pointer">
                  Sistemas a Medida
                </button>
              </li>
            </ul>
          </div>

          {/* Columna 3: Navegación */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-excalix-white mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-sm text-excalix-muted">
              <li>
                <button type="button" onClick={() => scrollToSection('beneficios')} className="hover:text-excalix-white transition-colors cursor-pointer">
                  Beneficios
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('proyectos')} className="hover:text-excalix-white transition-colors cursor-pointer">
                  Proyectos
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('proceso')} className="hover:text-excalix-white transition-colors cursor-pointer">
                  Proceso
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollToSection('preguntas')} className="hover:text-excalix-white transition-colors cursor-pointer">
                  Preguntas frecuentes
                </button>
              </li>
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-excalix-white mb-4">
              Contacto directo
            </h4>
            <ul className="space-y-2.5 text-sm text-excalix-muted">
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
                  className="text-excalix-success-light hover:underline"
                >
                  WhatsApp {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>{siteConfig.responseTime}</li>
              <li>{siteConfig.heroHook}</li>
            </ul>
          </div>
        </div>

        {/* Marca tipográfica grande decorativa */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden text-center my-4"
        >
          <p className="font-['Space_Grotesk'] font-black uppercase tracking-tight leading-none text-[clamp(2.8rem,12vw,10rem)] text-white/[0.035]">
            EXCALIX CODE
          </p>
        </div>

        {/* Separador y Copyright */}
        <div className="pt-8 border-t border-excalix-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-excalix-muted text-xs font-medium">
            © {currentYear} Excalix Code · {siteConfig.location} · Todos los derechos reservados.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 text-excalix-white text-xs font-bold uppercase tracking-widest hover:text-excalix-orange transition-colors group cursor-pointer"
          >
            Volver arriba
            <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
          </button>

          <div className="flex items-center gap-5 text-xs text-excalix-muted">
            <a href="/admin" className="hover:text-excalix-white transition-colors">
              Admin
            </a>
            <span className="cursor-default">React &amp; Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
