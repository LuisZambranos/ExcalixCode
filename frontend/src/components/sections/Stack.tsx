import { motion } from 'framer-motion';

const techStack = [
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  { name: "Vite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" },
  { name: "Gemini AI", icon: "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/gemini-color.png" },
  { name: "Claude AI", icon: "https://www.anthropic.com/favicon.ico" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Framer Motion", icon: "https://www.svgrepo.com/show/452207/framer.svg" },
  { name: "Trello", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trello/trello-plain.svg" },
  { name: "Sanity.io", icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%23F03E2F'/%3E%3Cpath d='M32.4 16c-6.8 0-11.5 3.6-11.5 9.1 0 4.6 3.1 7.2 8.7 8.4l4.7 1c3.1.7 4.4 1.7 4.4 3.4 0 2.1-2.1 3.5-5.4 3.5-3.9 0-6.5-1.6-7.4-4.6l-6.1 2c1.6 5.6 6.4 8.7 13.6 8.7 7.4 0 12.1-3.8 12.1-9.6 0-4.9-3.1-7.5-9.1-8.8l-4.5-1c-2.9-.6-4.2-1.5-4.2-3.2 0-1.9 1.9-3.2 4.8-3.2 3.2 0 5.3 1.4 6.2 3.9l5.9-2.1C43 18.8 38.7 16 32.4 16z' fill='%23fff'/%3E%3C/svg%3E" },
];

const Stack = () => {
  return (
    <section className="relative max-w-6xl mx-auto px-6 py-16 z-10" id="stack">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-8"
      >
        <span className="text-excalix-muted font-mono text-[11px] tracking-widest uppercase mb-2 block">
          — Respaldo técnico
        </span>
        <h2 className="font-['Space_Grotesk'] text-excalix-white text-2xl sm:text-3xl font-bold">
          Tecnologías que <span className="text-excalix-purple">usamos</span>
        </h2>
      </motion.div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {techStack.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.02 }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-excalix-dark/80 border border-white/10 hover:border-excalix-purple/50 transition-colors"
          >
            <img
              src={tech.icon}
              alt={tech.name}
              loading="lazy"
              className="w-4 h-4 object-contain shrink-0"
            />
            <span className="text-excalix-muted hover:text-excalix-white text-xs font-semibold tracking-tight transition-colors">
              {tech.name}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stack;
