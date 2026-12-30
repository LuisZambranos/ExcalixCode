import { motion } from 'framer-motion';
import { ArrowUpRight, Globe2, ShieldCheck, Sparkles, Star, Zap } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { trackEvent } from '../../utils/analytics';

const Testimonials = () => {
  const { testimonials, projects, siteConfig, getWhatsAppUrl } = useContent();
  const visibleTestimonials = [...testimonials]
    .filter((item) => item.visible)
    .sort((a, b) => a.order - b.order);

  const visibleProjectCount = projects.filter((p) => p.visible).length;

  const hasTestimonials = visibleTestimonials.length > 0;
  const averageRating = hasTestimonials
    ? (
        visibleTestimonials.reduce((acc, item) => acc + item.rating, 0) /
        visibleTestimonials.length
      ).toFixed(1)
    : null;

  return (
    <section id="testimonios" className="relative max-w-7xl mx-auto px-6 py-24 z-10">
      {hasTestimonials ? (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div>
              <span className="text-excalix-orange font-mono text-xs tracking-widest uppercase mb-3 block">
                — Reseñas reales
              </span>
              <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl md:text-5xl font-bold text-excalix-white mb-2">
                <span className="text-amber-400">{averageRating}</span> en opiniones con{' '}
                <span className="text-excalix-purple">{visibleTestimonials.length} clientes</span>
              </h2>
              <div className="flex items-center gap-1 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={18} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleTestimonials.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="rounded-2xl bg-excalix-dark/80 border border-white/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: Math.min(5, Math.max(1, item.rating)) }).map((_, i) => (
                      <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-excalix-white/90 leading-relaxed mb-6">
                    «{item.quote}»
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-9 h-9 rounded-full bg-linear-to-br from-excalix-purple to-excalix-orange flex items-center justify-center text-xs font-bold text-white shrink-0">
                    {item.author.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-excalix-white truncate">
                      {item.author}
                    </p>
                    <p className="text-xs text-excalix-muted truncate">
                      {item.business}
                      {item.date ? ` · ${item.date}` : ''}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-excalix-dark/75 border border-white/10 p-8 sm:p-10 md:p-12"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
            <div className="max-w-xl">
              <span className="text-excalix-success-light font-mono text-xs tracking-widest uppercase mb-3 block">
                — Confianza y respaldo
              </span>
              <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold text-excalix-white mb-3">
                Proyectos reales, <span className="text-excalix-purple">en producción hoy</span>
              </h2>
              <p className="text-sm sm:text-base text-excalix-muted leading-relaxed">
                Cada sistema que ves arriba está operativo y atendiendo negocios reales. Trato directo con quien diseña y programa tu proyecto.
              </p>
            </div>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'testimonials_cta' })}
              className="group self-start lg:self-center inline-flex items-center gap-2 bg-excalix-white text-excalix-bg font-bold text-sm py-3.5 px-6 rounded-xl hover:scale-[1.03] transition-transform shadow-[0_0_20px_rgba(138,43,226,0.3)] shrink-0"
            >
              <span>Pedir borrador gratis</span>
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-5">
              <Sparkles size={18} className="text-excalix-purple mb-3" />
              <p className="font-['Space_Grotesk'] text-2xl font-bold text-excalix-white">
                {visibleProjectCount}+
              </p>
              <p className="text-xs text-excalix-muted mt-1">
                Sistemas y webs en línea
              </p>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-5">
              <Zap size={18} className="text-excalix-orange mb-3" />
              <p className="font-['Space_Grotesk'] text-2xl font-bold text-excalix-white">
                &lt; 24 h
              </p>
              <p className="text-xs text-excalix-muted mt-1">
                Borrador visual gratis sin compromiso
              </p>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-5">
              <ShieldCheck size={18} className="text-excalix-success-light mb-3" />
              <p className="font-['Space_Grotesk'] text-2xl font-bold text-excalix-white">
                100%
              </p>
              <p className="text-xs text-excalix-muted mt-1">
                Código propio y dominio a tu nombre
              </p>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-5">
              <Globe2 size={18} className="text-excalix-fuchsia mb-3" />
              <p className="font-['Space_Grotesk'] text-2xl font-bold text-excalix-white">
                Remoto
              </p>
              <p className="text-xs text-excalix-muted mt-1">
                {siteConfig.location} · {siteConfig.coverage}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default Testimonials;
