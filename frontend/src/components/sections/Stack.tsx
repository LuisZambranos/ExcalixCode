import { motion } from 'framer-motion';

const techStack = [
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  { name: "Vite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" },
  { name: "Gemini AI", icon: "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/gemini-color.png" }, // Logo sutil de Google AI
  { name: "Claude AI", icon: "https://www.anthropic.com/favicon.ico" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Framer Motion", icon: "https://www.svgrepo.com/show/452207/framer.svg" },
];

const Stack = () => {
  return (
    <section className="relative max-w-7xl mx-auto px-6 py-24 z-10" id="stack">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-['Space_Grotesk'] text-excalix-white text-3xl md:text-5xl font-bold mb-4">
          Tecnologías de <span className="text-excalix-purple">Vanguardia</span>
        </h2>
        <p className="text-excalix-muted max-w-xl mx-auto">
          Dominio técnico en las herramientas que definen el presente y el futuro del desarrollo de software.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {techStack.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            className="relative group p-px rounded-2xl overflow-hidden transition-all duration-300"
          >
            {/* Fondo de degradado que aparece solo en hover */}
            <div className="absolute inset-0 bg-linear-to-br from-excalix-purple via-excalix-fuchsia to-excalix-orange opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-gradient-slow"></div>
            
            {/* Contenido de la tarjeta */}
            <div className="relative flex flex-col items-center justify-center p-6 rounded-[15px] bg-excalix-dark/90 backdrop-blur-sm border border-excalix-border h-full transition-colors group-hover:bg-excalix-dark/40">
              <div className="w-12 h-12 mb-4 flex items-center justify-center">
                <img 
                  src={tech.icon} 
                  alt={tech.name} 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-excalix-muted group-hover:text-excalix-white text-sm font-bold tracking-tight transition-colors text-center">
                {tech.name}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stack;