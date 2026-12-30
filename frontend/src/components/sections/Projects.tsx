import { useState } from 'react';
import { motion } from 'framer-motion';
import { useContent } from '../../context/ContentContext';
import { trackEvent } from '../../utils/analytics';
import type { ProjectCategory } from '../../data/types';

const filterOptions: { id: 'todos' | ProjectCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'sistema', label: 'Sistemas' },
  { id: 'corporativo', label: 'Webs Corporativas' },
  { id: 'app', label: 'Apps' },
];

const Projects = () => {
  const { projects, getWhatsAppUrl } = useContent();
  const [activeFilter, setActiveFilter] = useState<'todos' | ProjectCategory>('todos');

  const allVisible = [...projects]
    .filter((project) => project.visible)
    .sort((a, b) => a.order - b.order);

  const visibleProjects =
    activeFilter === 'todos'
      ? allVisible
      : allVisible.filter((project) => project.categoryType === activeFilter);

  return (
    <section className="relative max-w-7xl mx-auto px-6 py-24 z-10" id="proyectos">
      
      {/* Título de la Sección */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <span className="text-excalix-purple font-mono text-xs tracking-widest uppercase mb-3 block">
            — Portafolio
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl md:text-5xl font-bold text-excalix-white mb-4">
            Sistemas que generan <span className="text-excalix-purple">Resultados</span>
          </h2>
          <p className="text-excalix-muted text-sm sm:text-base max-w-2xl">
            Arquitectura digital diseñada para escalar operaciones. Cada proyecto está hecho a medida para resolver cuellos de botella reales.
          </p>
        </div>

        {/* Filtros por categoría */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
          {filterOptions.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setActiveFilter(option.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-excalix-white text-excalix-bg border-excalix-white shadow-[0_0_15px_rgba(138,43,226,0.3)]'
                    : 'bg-excalix-dark/70 text-excalix-muted border-white/10 hover:text-excalix-white hover:border-white/25'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Contenedor de Proyectos */}
      <div className="flex flex-col gap-28">
        
        {visibleProjects.map((project, index) => {
          const isEven = index % 2 !== 0; 
          
          return (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 md:gap-20 items-center`}
            >
              
              {/* LADO 1: MOCKUP VISUAL */}
              <div className="w-full md:w-1/2 relative group perspective-1000">
                <div className={`absolute -inset-1 bg-linear-to-r ${project.gradient} rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition duration-700`}></div>
                
                <div className="relative bg-excalix-dark/90 backdrop-blur-xl border border-excalix-border rounded-xl overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                  
                  <div className="h-10 bg-excalix-dark border-b border-excalix-border flex items-center relative px-4">
                    <div className="flex gap-2 absolute left-4">
                      <div className="w-3 h-3 rounded-full bg-mac-close"></div>
                      <div className="w-3 h-3 rounded-full bg-mac-min"></div>
                      <div className="w-3 h-3 rounded-full bg-mac-max"></div>
                    </div>
                    
                    <div className="mx-auto w-[60%] sm:w-[70%]">
                      <div className="bg-excalix-white/5 border border-excalix-border text-excalix-muted text-[10px] sm:text-xs text-center px-3 py-1 rounded-md truncate font-mono select-none">
                        {project.displayUrl}
                      </div>
                    </div>
                  </div>
                  
                  {/* Área de la imagen */}
                  <div className="aspect-video relative overflow-hidden bg-excalix-bg">
                    <img 
                      src={project.desktopImage} 
                      alt={`Mockup de ${project.title}`} 
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement!.innerHTML = `<div class="w-full h-full flex items-center justify-center text-excalix-muted font-bold tracking-widest">${project.title}</div>`;
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* LADO 2: TEXTO Y DETALLES */}
              <div className="w-full md:w-1/2 flex flex-col relative">
                
                <span className="absolute -top-16 -left-6 md:-left-12 text-[8rem] md:text-[12rem] font-['Space_Grotesk'] font-bold text-excalix-white/3 select-none pointer-events-none leading-none z-0">
                  0{index + 1}
                </span>

                <div className="relative z-10">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-excalix-purple/10 border border-excalix-purple/30 text-excalix-purple mb-4">
                    {project.category}
                  </span>
                  
                  <h3 className="font-['Space_Grotesk'] text-3xl sm:text-4xl md:text-5xl font-bold text-excalix-white mb-6">
                    {project.title}
                  </h3>
                  
                  <div className="mb-5">
                    <span className="text-excalix-white font-bold text-sm block mb-1.5">Reto</span>
                    <p className="text-excalix-muted text-sm sm:text-base leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                  
                  <div className="mb-7">
                    <span className="text-excalix-white font-bold text-sm block mb-1.5">Solución</span>
                    <p className="text-excalix-muted text-sm sm:text-base leading-relaxed">
                      {project.solution}
                    </p>
                  </div>

                  <div className={`relative rounded-xl p-px bg-linear-to-br ${project.gradient} mb-7`}>
                    <div className="bg-excalix-dark rounded-[11px] p-5 h-full">
                      <h4 className="text-excalix-orange font-bold text-base mb-3 flex items-center gap-2">
                        ⚡ El Impacto
                      </h4>
                      <ul className="text-excalix-muted text-sm space-y-1.5 list-disc pl-5 marker:text-excalix-purple">
                        {project.impact.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs font-semibold text-excalix-muted bg-excalix-white/5 border border-excalix-border px-3 py-1 rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('project_click', { project: project.title, location: 'projects_section' })}
                      className="inline-block text-center bg-excalix-orange hover:bg-excalix-orange-hover text-excalix-white font-bold text-sm py-3 px-6 rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(255,107,0,0.35)] shrink-0"
                    >
                      Ver Sistema &rarr;
                    </a>
                    <a
                      href={getWhatsAppUrl(
                        `Hola Luis, vi tu proyecto "${project.title}" en Excalix Code y me gustaría cotizar algo similar para mi negocio.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('whatsapp_click', { location: 'project_similar', project: project.title })}
                      className="inline-block text-center bg-excalix-dark/80 border border-white/15 hover:border-excalix-purple/70 text-excalix-white font-semibold text-sm py-3 px-5 rounded-lg transition-all duration-300 shrink-0"
                    >
                      ¿Algo similar? Cotizar &rarr;
                    </a>
                  </div>
                  
                </div>
              </div>

            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
