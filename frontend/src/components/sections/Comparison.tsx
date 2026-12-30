import { motion } from 'framer-motion';
import { Check, HelpCircle, MessageSquare, X } from 'lucide-react';

const commonQuestions = [
  '¿Cuánto vale?',
  '¿Dónde están?',
  '¿Hacen envíos?',
  '¿Atienden hoy?',
];

const manualPainPoints = [
  'Respondes recién al día siguiente',
  'Mandas la ubicación a mano cada vez',
  'No contestas a tiempo y pierdes la venta',
  'El cliente se aburre y le escribe a otro',
];

const webSolutions = [
  { title: 'Precios claros a la vista', detail: 'En la misma página, 24/7' },
  { title: 'Mapa y horarios actualizados', detail: 'Con botón para cómo llegar' },
  { title: 'Despacho y reservas explicadas', detail: 'Con pago en línea opcional' },
  { title: 'WhatsApp con pedido listo', detail: 'Te escriben ya decididos' },
];

const Comparison = () => {
  return (
    <section id="comparativa" className="relative max-w-7xl mx-auto px-6 py-24 z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <span className="text-excalix-purple font-mono text-xs tracking-widest uppercase mb-3 block">
          — El antes y después
        </span>
        <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl md:text-5xl font-bold text-excalix-white mb-4">
          El mismo cliente, <span className="text-excalix-orange">en dos negocios</span>
        </h2>
        <p className="text-excalix-muted text-sm sm:text-base leading-relaxed">
          Te encuentra, le interesa y pregunta. Lo que cambia si te compra o se va es dónde encuentra la respuesta.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Columna izquierda: Solo Instagram / Manual */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="rounded-2xl bg-excalix-dark/60 border border-white/10 p-6 sm:p-8 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-['Space_Grotesk'] text-lg font-bold text-excalix-muted">
              Solo con Instagram / manual
            </h3>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-400 bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-full">
              <X size={12} />
              Ventas perdidas
            </span>
          </div>

          <div className="space-y-3 my-auto">
            {commonQuestions.map((question, index) => (
              <div
                key={question}
                className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2.5 sm:gap-3"
              >
                <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-excalix-muted">
                  <MessageSquare size={14} className="shrink-0 opacity-60" />
                  <span>{question}</span>
                </div>
                <span className="hidden sm:block text-red-400/50 text-xs font-mono">···</span>
                <div className="flex items-center gap-2 rounded-xl bg-red-500/5 border border-red-500/20 px-3.5 py-2.5 text-xs sm:text-sm text-red-200/80">
                  <HelpCircle size={14} className="text-red-400 shrink-0" />
                  <span>{manualPainPoints[index]}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Columna derecha: Con tu web o sistema */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="relative rounded-2xl p-px bg-linear-to-br from-excalix-purple via-excalix-fuchsia to-excalix-orange shadow-[0_0_40px_rgba(138,43,226,0.18)]"
        >
          <div className="h-full rounded-[15px] bg-[#0B0B12] p-6 sm:p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-['Space_Grotesk'] text-lg font-bold text-excalix-white">
                Con tu web o sistema
              </h3>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-excalix-success-light bg-excalix-success/10 border border-excalix-success/30 px-2.5 py-1 rounded-full">
                <Check size={12} strokeWidth={3} />
                Activo 24/7
              </span>
            </div>

            <div className="space-y-3 my-auto">
              {commonQuestions.map((question, index) => {
                const sol = webSolutions[index];
                return (
                  <div
                    key={question}
                    className="grid grid-cols-1 sm:grid-cols-[0.9fr_auto_1.2fr] items-center gap-2.5 sm:gap-3"
                  >
                    <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm text-excalix-white/85">
                      <MessageSquare size={14} className="text-excalix-purple shrink-0" />
                      <span>{question}</span>
                    </div>
                    <span className="hidden sm:inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-linear-to-r from-excalix-purple to-excalix-orange text-[10px] font-bold text-white shrink-0">
                      web
                    </span>
                    <div className="flex items-start gap-2 rounded-xl bg-excalix-success/5 border border-excalix-success/25 px-3.5 py-2">
                      <Check size={14} className="text-excalix-success-light shrink-0 mt-0.5" strokeWidth={2.5} />
                      <div className="leading-tight">
                        <p className="text-xs sm:text-sm font-semibold text-excalix-white">
                          {sol.title}
                        </p>
                        <p className="text-[11px] text-excalix-muted">{sol.detail}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Comparison;
