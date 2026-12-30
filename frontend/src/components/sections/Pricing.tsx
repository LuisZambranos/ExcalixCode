import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Clock, ShieldCheck } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { trackEvent } from '../../utils/analytics';

const Pricing = () => {
  const { pricing, siteConfig, getWhatsAppUrl } = useContent();
  const visiblePlans = [...pricing]
    .filter((plan) => plan.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <section id="precios" className="relative max-w-7xl mx-auto px-6 py-24 z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
      >
        <div className="max-w-2xl">
          <span className="text-excalix-orange font-mono text-xs tracking-widest uppercase mb-3 block">
            — Precios claros
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl md:text-5xl font-bold text-excalix-white mb-4">
            Planes con precio <span className="text-excalix-purple">transparente</span>
          </h2>
          <p className="text-excalix-muted text-sm sm:text-base leading-relaxed">
            {siteConfig.paymentTerms}. Si necesitas algo más grande o específico, cotizamos por alcance sin compromiso.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-medium text-excalix-muted bg-excalix-dark/80 border border-white/10 rounded-full px-4 py-2 self-start md:self-auto">
          <ShieldCheck size={14} className="text-excalix-success-light shrink-0" />
          Dominio y código quedan a tu nombre
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
        {visiblePlans.map((plan, index) => {
          const isHighlighted = Boolean(plan.highlighted);

          const cardContent = (
            <div
              className={`relative h-full rounded-2xl p-6 flex flex-col justify-between transition-transform duration-300 ${
                isHighlighted
                  ? 'bg-[#0C0B14] rounded-[15px]'
                  : 'bg-excalix-dark/80 border border-white/10 hover:border-white/25'
              }`}
            >
              <div>
                {/* Tiempo + badge */}
                <div className="flex items-center justify-between gap-2 mb-5 min-h-[26px]">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-excalix-muted">
                    <Clock size={12} className={isHighlighted ? 'text-excalix-orange' : 'text-excalix-purple'} />
                    {plan.deliveryTime}
                  </span>
                  {plan.badge && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-linear-to-r from-excalix-purple to-excalix-orange text-white shadow-sm">
                      {plan.badge}
                    </span>
                  )}
                </div>

                {/* Nombre y descripción */}
                <h3 className="font-['Space_Grotesk'] text-xl font-bold text-excalix-white mb-1.5">
                  {plan.name}
                </h3>
                <p className="text-xs sm:text-sm text-excalix-muted leading-relaxed mb-6 min-h-[40px]">
                  {plan.tagline}
                </p>

                {/* Precio */}
                <div className="mb-6 pb-6 border-b border-white/10">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-excalix-muted block mb-1">
                    {plan.priceLabel}
                  </span>
                  <div className="font-['Space_Grotesk'] text-3xl sm:text-[2.15rem] font-black text-excalix-white tracking-tight leading-none">
                    {plan.priceFrom}
                  </div>
                  {plan.priceNote && (
                    <span className="text-[11px] text-excalix-muted/80 block mt-1.5">
                      {plan.priceNote}
                    </span>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-7">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-excalix-white/85">
                      <Check
                        size={15}
                        strokeWidth={2.5}
                        className={`shrink-0 mt-0.5 ${
                          isHighlighted ? 'text-excalix-orange' : 'text-excalix-success-light'
                        }`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Botón CTA */}
              <a
                href={getWhatsAppUrl(plan.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('pricing_plan_click', { plan: plan.name, price: plan.priceFrom })}
                className={`group w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-300 ${
                  isHighlighted
                    ? 'bg-excalix-white text-excalix-bg shadow-[0_0_22px_rgba(217,70,239,0.35)] hover:shadow-[0_0_30px_rgba(255,107,0,0.45)] hover:scale-[1.02]'
                    : 'bg-white/5 text-excalix-white border border-white/15 hover:bg-excalix-purple/20 hover:border-excalix-purple/60'
                }`}
              >
                <span>Quiero este plan</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          );

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className={
                isHighlighted
                  ? 'rounded-2xl p-px bg-linear-to-br from-excalix-purple via-excalix-fuchsia to-excalix-orange shadow-[0_0_35px_rgba(138,43,226,0.25)] lg:-translate-y-2'
                  : ''
              }
            >
              {cardContent}
            </motion.div>
          );
        })}
      </div>

      {/* Nota inferior */}
      <p className="text-center text-xs text-excalix-muted mt-8">
        Valores referenciales en CLP (no incluyen renovación anual de dominio .cl / .com).{' '}
        <a
          href={getWhatsAppUrl('Hola Luis, necesito una cotización personalizada fuera de los planes publicados.')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: 'pricing_custom' })}
          className="text-excalix-white underline underline-offset-4 hover:text-excalix-orange transition-colors"
        >
          ¿Necesitas algo distinto? Escríbeme
        </a>
        .
      </p>
    </section>
  );
};

export default Pricing;
