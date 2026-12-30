import { motion } from 'framer-motion';
import { Check, MessageCircle, Search, Smartphone, SlidersHorizontal, CreditCard } from 'lucide-react';

const Benefits = () => {
  return (
    <section id="beneficios" className="relative max-w-7xl mx-auto px-6 py-24 z-10">
      {/* Encabezado */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <span className="text-excalix-orange font-mono text-xs tracking-widest uppercase mb-3 block">
          — Ventajas reales
        </span>
        <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl md:text-5xl font-bold text-excalix-white mb-4">
          La diferencia se nota <span className="text-excalix-purple">al tiro</span>
        </h2>
        <p className="text-excalix-muted text-sm sm:text-base leading-relaxed">
          Webs y sistemas pensados para negocios reales. Cada tarjeta indica desde qué plan viene incluida, sin letra chica.
        </p>
      </motion.div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
        {/* Tarjeta 1: Te escriben por WhatsApp (col-span-4) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="md:col-span-4 group relative rounded-2xl bg-excalix-dark/80 border border-white/10 hover:border-excalix-success/40 p-6 sm:p-7 overflow-hidden transition-colors"
        >
          <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-excalix-success/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between h-full">
            <div className="max-w-sm">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-excalix-success-light bg-excalix-success/10 border border-excalix-success/25 px-2.5 py-1 rounded-full mb-4">
                <MessageCircle size={12} />
                Todos los planes
              </span>
              <h3 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold text-excalix-white mb-2">
                Te escriben directo al WhatsApp
              </h3>
              <p className="text-excalix-muted text-sm leading-relaxed">
                Cada botón abre WhatsApp con el mensaje listo según el servicio o plan que eligió tu cliente. Menos formularios eternos, más ventas cerradas.
              </p>
            </div>

            {/* Mini preview de chat */}
            <div className="w-full lg:w-[300px] shrink-0 rounded-xl bg-excalix-bg/90 border border-white/10 p-3.5 space-y-2.5 text-xs">
              <div className="bg-white/5 border border-white/10 rounded-lg rounded-tl-xs px-3 py-2 max-w-[88%]">
                <p className="text-[10px] font-bold text-excalix-purple mb-0.5">Camila</p>
                <p className="text-excalix-white/90">Hola, ¿tienen hora para hoy a las 18:00?</p>
              </div>
              <div className="bg-excalix-success/15 border border-excalix-success/30 rounded-lg rounded-tr-xs px-3 py-2 max-w-[88%] ml-auto">
                <p className="text-excalix-success-light">Sí, disponible. ¿Te envío el link para confirmar?</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-lg rounded-tl-xs px-3 py-2 max-w-[88%]">
                <p className="text-[10px] font-bold text-excalix-orange mb-0.5">Jorge</p>
                <p className="text-excalix-white/90">Quiero cotizar el plan Web Pyme con panel.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tarjeta 2: Abre rápido en el celular (col-span-2) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="md:col-span-2 group relative rounded-2xl bg-excalix-dark/80 border border-white/10 hover:border-excalix-purple/40 p-6 overflow-hidden transition-colors flex flex-col justify-between"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-excalix-success-light bg-excalix-success/10 border border-excalix-success/25 px-2.5 py-1 rounded-full mb-4">
              <Smartphone size={12} />
              Todos los planes
            </span>
            <h3 className="font-['Space_Grotesk'] text-xl font-bold text-excalix-white mb-2">
              Abre rápido en el celular
            </h3>
            <p className="text-excalix-muted text-sm leading-relaxed mb-5">
              Código propio y liviano, sin plantillas pesadas que espanten al cliente con mala señal.
            </p>
          </div>

          <div className="rounded-xl bg-excalix-bg/90 border border-white/10 p-4 flex justify-center">
            <div className="w-28 rounded-xl border border-white/20 bg-excalix-dark p-2 space-y-1.5">
              <div className="w-8 h-1 rounded-full bg-white/20 mx-auto" />
              <div className="h-7 rounded-md bg-linear-to-r from-excalix-purple/30 to-excalix-orange/25 border border-white/10" />
              <div className="h-1.5 w-3/4 rounded bg-white/15" />
              <div className="h-1.5 w-1/2 rounded bg-white/10" />
              <div className="mt-2 inline-flex w-full items-center justify-center gap-1 rounded-md bg-excalix-success text-excalix-bg font-bold text-[10px] py-1">
                <Check size={10} strokeWidth={3} />
                Lista &lt; 1s
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tarjeta 3: Apareces en Google (col-span-2) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="md:col-span-2 group relative rounded-2xl bg-excalix-dark/80 border border-white/10 hover:border-excalix-purple/40 p-6 overflow-hidden transition-colors flex flex-col justify-between"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-excalix-purple bg-excalix-purple/10 border border-excalix-purple/25 px-2.5 py-1 rounded-full mb-4">
              <Search size={12} />
              Desde Web Pyme
            </span>
            <h3 className="font-['Space_Grotesk'] text-xl font-bold text-excalix-white mb-2">
              Apareces en Google
            </h3>
            <p className="text-excalix-muted text-sm leading-relaxed mb-5">
              SEO técnico, datos estructurados y ficha local para que te encuentren quienes ya buscan tu servicio.
            </p>
          </div>

          <div className="rounded-xl bg-excalix-bg/90 border border-white/10 p-3 space-y-2 text-[11px]">
            <div className="flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-2.5 py-1 text-excalix-muted">
              <Search size={11} className="shrink-0" />
              <span className="truncate">barbería en santiago</span>
            </div>
            <div className="rounded-lg bg-excalix-purple/10 border border-excalix-purple/40 p-2">
              <p className="font-semibold text-excalix-white truncate">Tu Negocio Destacado</p>
              <p className="text-[10px] text-amber-400">★★★★★ 5.0 · Reserva en línea</p>
            </div>
            <div className="px-2 py-0.5 text-excalix-muted/60">
              <p className="truncate">Otro local · Sin sitio web</p>
            </div>
          </div>
        </motion.div>

        {/* Tarjeta 4: Tú mismo la editas (col-span-2) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="md:col-span-2 group relative rounded-2xl bg-excalix-dark/80 border border-white/10 hover:border-excalix-orange/40 p-6 overflow-hidden transition-colors flex flex-col justify-between"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-excalix-orange bg-excalix-orange/10 border border-excalix-orange/25 px-2.5 py-1 rounded-full mb-4">
              <SlidersHorizontal size={12} />
              Desde Web Pyme
            </span>
            <h3 className="font-['Space_Grotesk'] text-xl font-bold text-excalix-white mb-2">
              Tú la editas
            </h3>
            <p className="text-excalix-muted text-sm leading-relaxed mb-5">
              Panel sencillo para actualizar precios, fotos, horarios o textos en segundos sin llamar a nadie.
            </p>
          </div>

          <div className="rounded-xl bg-excalix-bg/90 border border-white/10 p-3 space-y-2 text-[11px]">
            <div className="flex items-center justify-between rounded-md bg-white/5 border border-white/10 px-2.5 py-1.5">
              <span className="text-excalix-muted">Plan mensual</span>
              <span className="text-excalix-white font-mono line-through opacity-50 mr-1">$25.000</span>
            </div>
            <div className="flex items-center justify-between rounded-md bg-white/5 border border-white/10 px-2.5 py-1.5">
              <span className="text-excalix-muted">Horario sábado</span>
              <span className="text-excalix-white font-mono">10:00 – 19:00</span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-excalix-orange/20 border border-excalix-orange/40 text-excalix-orange font-semibold px-2.5 py-1 text-[10px]">
              <Check size={11} />
              Guardado, ya está en tu web
            </div>
          </div>
        </motion.div>

        {/* Tarjeta 5: Cobros y reservas en línea (col-span-2) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="md:col-span-2 group relative rounded-2xl bg-excalix-dark/80 border border-white/10 hover:border-excalix-fuchsia/40 p-6 overflow-hidden transition-colors flex flex-col justify-between"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-excalix-fuchsia bg-excalix-fuchsia/10 border border-excalix-fuchsia/25 px-2.5 py-1 rounded-full mb-4">
              <CreditCard size={12} />
              Tienda / Sistemas
            </span>
            <h3 className="font-['Space_Grotesk'] text-xl font-bold text-excalix-white mb-2">
              Cobros y reservas en línea
            </h3>
            <p className="text-excalix-muted text-sm leading-relaxed mb-5">
              Webpay, Mercado Pago o transferencia. Cada pedido o reserva llega al instante a tu WhatsApp y correo.
            </p>
          </div>

          <div className="rounded-xl bg-excalix-bg/90 border border-white/10 p-3.5 text-[11px]">
            <p className="text-[10px] text-excalix-muted mb-1">Pedido #1043 · hoy 12:04</p>
            <p className="font-['Space_Grotesk'] text-2xl font-bold text-excalix-white mb-2.5">
              $86.000
            </p>
            <div className="space-y-1 border-t border-white/10 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-excalix-muted">Webpay</span>
                <span className="font-semibold text-excalix-white">$50.000</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-excalix-muted">Mercado Pago</span>
                <span className="font-semibold text-excalix-white">$36.000</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
