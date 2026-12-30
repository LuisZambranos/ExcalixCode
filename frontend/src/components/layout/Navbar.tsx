import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from '../../assets/logoExcalix.png';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { useContent } from '../../context/ContentContext';
import { trackEvent } from '../../utils/analytics';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);
  
  // Extraemos la lógica centralizada del hook
  const { scrollToSection } = useSmoothScroll();
  const { getWhatsAppUrl } = useContent();

  useEffect(() => {
    const handleScroll = () => {
      // 1. Activar el fondo borroso al bajar
      setScrolled(window.scrollY > 50);

      // 2. Lógica directa por ID
      const sections = ['beneficios', 'proyectos', 'precios', 'proceso', 'preguntas'];
      let currentActive = '';

      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Lógica: Detecta si la sección está en el viewport
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= 100) {
            currentActive = id;
          }
        }
      });

      // Si estamos en el Hero (muy arriba), limpiamos la selección
      if (window.scrollY < 300) {
        setActiveSection('');
      } else if (currentActive) {
        setActiveSection(currentActive);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); 

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { name: 'Beneficios', href: '#beneficios', id: 'beneficios' },
    { name: 'Proyectos', href: '#proyectos', id: 'proyectos' },
    { name: 'Precios', href: '#precios', id: 'precios' },
    { name: 'Proceso', href: '#proceso', id: 'proceso' },
    { name: 'Preguntas', href: '#preguntas', id: 'preguntas' },
  ];

  return (
    <>
      {/* 1. LOGO INDEPENDIENTE */}
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-6 left-6 z-60 cursor-pointer flex items-start"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <img 
          src={Logo}
          alt="Excalix Logo" 
          className="h-16 md:h-24 md:-mt-6 w-auto object-contain drop-shadow-[0_0_15px_var(--color-excalix-purple)]"
        />
      </motion.div>

      {/* 2. NAVBAR FIXED */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 px-6 transition-all duration-500 ${
          scrolled 
            ? 'py-4 bg-excalix-bg/80 backdrop-blur-md border-b border-excalix-border/50 shadow-lg' 
            : 'py-6 bg-transparent border-transparent shadow-none'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between relative">
          
          <div className="hidden md:flex items-center z-50 cursor-pointer pl-28">
            <span className="text-xl font-extrabold text-excalix-white tracking-wider">
              EXCALIX <span className="text-excalix-purple">CODE</span>
            </span>
          </div>

          <div className="md:hidden w-10"></div>

          <div className="md:hidden absolute left-1/2 transform -translate-x-1/2 text-lg font-extrabold text-excalix-white tracking-wider z-40 pointer-events-none">
            EXCALIX <span className="text-excalix-purple">CODE</span>
          </div>
          
          {/* BLOQUE CENTRAL DESKTOP: Menú */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 bg-excalix-dark/90 border border-excalix-border rounded-full px-8 py-3">
            <ul className="flex gap-8 text-excalix-muted font-medium text-sm">
              {navLinks.map((link) => (
                <li key={link.name} className="relative flex flex-col items-center">
                  <a 
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id); // Usando el Hook
                    }}
                    className={`transition-colors duration-300 ${
                      activeSection === link.id ? 'text-excalix-white' : 'hover:text-excalix-white'
                    }`}
                  >
                    {link.name}
                  </a>
                  
                  {/* PUNTITO INDICADOR ANIMADO */}
                  <AnimatePresence>
                    {activeSection === link.id && (
                      <motion.div
                        layoutId="navDot"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="absolute -bottom-3 w-1.5 h-1.5 rounded-full bg-excalix-purple"
                      />
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
          </div>

          <a 
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'navbar_desktop' })}
            className="hidden md:flex items-center gap-2 bg-excalix-white text-excalix-bg text-sm font-bold px-5 py-2.5 rounded-full hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(138,43,226,0.35)] hover:shadow-[0_0_25px_rgba(255,107,0,0.45)] cursor-pointer"
          >
            Cotizar
            <span className="w-2 h-2 rounded-full bg-excalix-success animate-pulse" />
          </a>

          <button 
            className="md:hidden text-excalix-white z-50 bg-excalix-dark border border-excalix-border p-2 rounded-md"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </motion.nav>

      {/* 3. MENÚ MÓVIL FULLSCREEN */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-excalix-bg/95 backdrop-blur-xl flex flex-col items-center justify-center h-screen"
          >
            <ul className="flex flex-col items-center gap-8 text-2xl font-bold text-excalix-white">
              {navLinks.map((link) => (
                <motion.li 
                  key={link.name}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <a 
                    href={link.href} 
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id); // Usando el Hook
                      setIsOpen(false);
                    }}
                    className={`${activeSection === link.id ? 'text-excalix-purple' : 'hover:text-excalix-purple'} transition-colors`}
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
              <motion.li whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <a 
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackEvent('whatsapp_click', { location: 'navbar_mobile' });
                    setIsOpen(false);
                  }}
                  className="inline-flex items-center gap-2 bg-excalix-white text-excalix-bg font-bold text-lg px-7 py-3.5 rounded-full mt-4 shadow-[0_0_25px_rgba(255,107,0,0.35)]"
                >
                  Pedir borrador gratis
                  <span className="w-2.5 h-2.5 rounded-full bg-excalix-success" />
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;