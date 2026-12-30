import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useContent } from '../../context/ContentContext';

const FAQ = () => {
  const { faqs } = useContent();
  const visibleFaqs = [...faqs]
    .filter((item) => item.visible)
    .sort((a, b) => a.order - b.order);

  const [openId, setOpenId] = useState<string | null>(visibleFaqs[0]?.id ?? null);

  if (visibleFaqs.length === 0) return null;

  return (
    <section id="preguntas" className="relative max-w-4xl mx-auto px-6 py-24 z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <span className="text-excalix-purple font-mono text-xs tracking-widest uppercase mb-3 block">
          — Preguntas frecuentes
        </span>
        <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl md:text-5xl font-bold text-excalix-white mb-3">
          Lo que todos <span className="text-excalix-orange">preguntan</span>
        </h2>
        <p className="text-excalix-muted text-sm sm:text-base">
          Respuestas claras antes de escribirnos, sin rodeos ni letra chica.
        </p>
      </motion.div>

      <div className="divide-y divide-white/10 border-y border-white/10">
        {visibleFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className="py-1">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
              >
                <span
                  className={`font-['Space_Grotesk'] text-base sm:text-lg font-semibold transition-colors ${
                    isOpen
                      ? 'text-excalix-white'
                      : 'text-excalix-white/85 group-hover:text-excalix-white'
                  }`}
                >
                  {faq.question}
                </span>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center border shrink-0 transition-all duration-300 ${
                    isOpen
                      ? 'bg-excalix-purple/20 border-excalix-purple text-excalix-purple rotate-45'
                      : 'bg-white/5 border-white/10 text-excalix-muted group-hover:text-excalix-white'
                  }`}
                >
                  <Plus size={16} />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 pr-10 text-sm sm:text-base text-excalix-muted leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
