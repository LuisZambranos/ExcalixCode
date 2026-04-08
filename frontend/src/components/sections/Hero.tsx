// Importamos el tipo 'Variants' para que TypeScript no se queje
import { motion, type Variants } from 'framer-motion';

const Hero = () => {
  // Aplicamos el tipo Variants a nuestros objetos de animación
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <motion.main 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      // AGREGADO: items-center text-center (móvil) y md:items-start md:text-left (desktop)
      className="relative max-w-7xl mx-auto px-6 pt-25 pb-32 flex flex-col items-center text-center md:items-start md:text-left z-10 min-h-[90vh]"
    >     
      
      <motion.h1 
        variants={itemVariants}
        className="font-['Space_Grotesk'] pt-20 text-7xl md:text-[7rem] font-black text-excalix-white leading-none tracking-tighter mb-5 drop-shadow-lg"
      >
        Excalix  <br />
        <span className="pb-2 pr-2 text-transparent bg-clip-text bg-linear-to-r from-excalix-purple via-excalix-fuchsia to-excalix-orange">
          Code
        </span>
      </motion.h1>

      <motion.div variants={itemVariants} className="mb-8">
        <span className="inline-flex items-center gap-2 border border-excalix-purple/30 bg-excalix-purple/10 text-excalix-purple font-semibold tracking-widest uppercase text-xs py-1.5 px-4 rounded-full">
          <span className="w-2 h-2 rounded-full bg-excalix-purple animate-pulse"></span>
          Disponible para proyectos
        </span>
      </motion.div>
      
      {/* AGREGADO: mx-auto md:mx-0 para que el bloque de texto se centre en móvil */}
      <motion.div variants={itemVariants} className="max-w-md mb-10 mx-auto md:mx-0">
        <h2 className="font-['Space_Grotesk'] text-excalix-white font-bold text-lg md:text-xl mb-4">
          El filo de la innovación digital —
        </h2>
        <p className="text-base md:text-lg text-excalix-muted leading-relaxed drop-shadow-md">
          Soluciones poderosas y resultados legendarios para llevar tu negocio al siguiente nivel. Transformamos tus problemas operativos en sistemas automatizados.
        </p>
      </motion.div>
      
      {/* AGREGADO: items-center md:items-end y w-full md:w-auto para centrar el botón y el scroll en móvil */}
      <motion.div 
        variants={itemVariants} 
        className="mt-8 md:mt-0 md:absolute md:bottom-42 md:right-6 flex flex-col items-center md:items-end gap-4 w-full md:w-auto"
      >
        <button className="bg-excalix-white text-excalix-bg font-bold py-4 px-8 rounded-lg transition-all duration-300 shadow-[0_0_20px_var(--color-excalix-orange)]">
          Ver Proyectos
        </button>

      
        
        <div className="flex flex-col items-center md:items-end gap-2">
           <span className="text-excalix-muted text-sm flex items-center gap-2 pr-4">
             <span className="animate-bounce">↓</span> scroll para explorar
           </span>
        </div>
      </motion.div>
    </motion.main>
  );
};

export default Hero;