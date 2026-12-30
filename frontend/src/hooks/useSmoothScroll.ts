export const useSmoothScroll = () => {
  // Offset de 96px para que el navbar fijo no tape el encabezado de cada sección
  const scrollToSection = (targetId: string, offset: number = 96) => {
    const element = document.getElementById(targetId);
    
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return { scrollToSection };
};