import { motion, type Variants } from 'framer-motion';

const processSteps = [
  {
    id: "01",
    title: "Consulta",
    description: "Analizamos tu modelo de negocio y detectamos los cuellos de botella operativos para definir una estrategia clara.",
    color: "purple"
  },
  {
    id: "02",
    title: "Diseño",
    description: "Forjamos la arquitectura visual y funcional. Iteramos hasta que el sistema se alinee perfectamente con tu visión.",
    color: "orange"
  },
  {
    id: "03",
    title: "Desarrollo",
    description: "Codificación de alto rendimiento. Sin plantillas, todo a medida para garantizar velocidad y escalabilidad total.",
    color: "purple"
  },
  {
    id: "04",
    title: "Entrega",
    description: "Lanzamiento y soporte post-entrega. Nos aseguramos de que el sistema trabaje por ti desde el primer día.",
    color: "orange"
  }
];

const Process = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="relative max-w-7xl mx-auto px-6 py-32 z-10" id="proceso">
      
      {/* Título de Sección */}
      <div className="mb-10">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-excalix-orange font-mono text-xs tracking-widest mb-4 block uppercase"
        >
          — Mi Metodología
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="font-['Space_Grotesk'] text-5xl md:text-7xl font-bold text-excalix-white leading-none"
        >
          Cómo trabajo
        </motion.h2>
        <div className="h-2 w-24 bg-linear-to-r from-excalix-purple to-excalix-orange mt-4 rounded-full"></div>

        {/* Texto con contorno estilo referencia */}
        <motion.h3 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="font-['Space_Grotesk'] text-5xl md:text-7xl font-bold text-outline leading-none uppercase opacity-40"
        >
          De la <span className="text-excalix-purple">idea</span> al <span className="text-excalix-orange">producto</span>
        </motion.h3>
      </div>
      

      {/* Grid de Pasos */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {processSteps.map((step) => (
          <motion.div
            key={step.id}
            variants={itemVariants}
            // En móvil el borde siempre tiene un poco de color (opacidad 0.2)
            className={`group relative p-10 rounded-3xl bg-excalix-dark/60 border ${
              step.color === 'purple' ? 'border-excalix-purple/20' : 'border-excalix-orange/20'
            } hover:border-opacity-100 transition-all duration-500 overflow-hidden`}
          >
            {/* El Número Estilo Santiago (Outline) */}
            <span className={`font-['Space_Grotesk'] text-5xl font-black mb-6 block ${
              step.color === 'purple' ? 'text-outline-purple' : 'text-outline-orange'
            }`}>
              {step.id}
            </span>

            <h4 className="font-['Space_Grotesk'] text-2xl font-bold text-excalix-white mb-4">
              {step.title}
            </h4>
            
            <p className="text-excalix-muted leading-relaxed text-base">
              {step.description}
            </p>

            {/* Decoración: Gradiente en la esquina (visible siempre en móvil, se intensifica en desktop) */}
            <div className={`absolute -bottom-2 -right-2 w-24 h-24 blur-3xl opacity-10 group-hover:opacity-30 transition-opacity rounded-full ${
              step.color === 'purple' ? 'bg-excalix-purple' : 'bg-excalix-orange'
            }`} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Process;