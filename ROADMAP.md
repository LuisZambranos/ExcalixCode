# Roadmap de Rediseño y Marketing — Excalix Code

Registro maestro de la transformación de **Excalix Code** para pasar de un portafolio técnico a una **web orientada a ventas, conversión y marketing**, manteniendo la identidad visual oscura/neón pero enfocada en dueños de negocios y pymes en Chile.

> **Cómo usar este archivo:** marca con `[x]` cada tarea completada a medida que avancemos por fases.

---

## Visión del cambio

- **Antes:** Portafolio orientado a mostrar código y stack técnico (_"El filo de la innovación digital"_).
- **Después:** Web comercial orientada a negocios y pymes en Chile: explica en 3 segundos qué vendes, demuestra tus trabajos en **PC + Móvil** desde el Hero (sin necesidad de scrollear), traduce lo técnico a beneficios de venta, filtra prospectos con **precios "desde"** y convierte directo por WhatsApp con mensajes pre-calificados.

---

## Fase 1 — Limpieza crítica, SEO base y arquitectura de datos

**Objetivo:** Corregir bugs activos que hoy hacen perder clientes o credibilidad, optimizar el SEO técnico y dejar los datos desacoplados para escalar fácilmente (y conectar un Panel Admin después sin rehacer el diseño).

- [x] **Corregir WhatsApp roto** en `frontend/src/components/sections/Contact.tsx`: cambiar `"958913461"` por `"56958913461"` (sin el código de país `56`, `wa.me` falla en muchos dispositivos).
- [x] **Corregir numeración desfasada** en `frontend/src/components/sections/Contact.tsx`: ajustar `— 07 / CONTACTO` para que coincida con la estructura real de secciones.
- [x] **Corregir copy y detalles visuales** en `frontend/src/components/sections/Projects.tsx`:
  - [x] Corregir typos y tildes (`usuraios`, `gestion`, `automaticamente`, `Mayor resultados en busqueda`).
  - [x] Diferenciar el gradiente de _Forja_ respecto al de _Escuela ULA_.
- [x] **Reemplazar enlace placeholder de Instagram** en `frontend/src/components/layout/Footer.tsx` (`https://instagram.com/tu-usuario`) — queda oculto hasta configurar la URL real en `siteConfig.ts`.
- [x] **Limpiar íconos inestables/pesados** en `frontend/src/components/sections/Stack.tsx`:
  - [x] Reemplazar el logo de Trello (URL externa de Bing thumbnail).
  - [x] Reemplazar el base64 gigante de Sanity.io por un SVG limpio.
- [x] **Optimizar SEO técnico** en `frontend/index.html`:
  - [x] Cambiar `lang="en"` por `lang="es-CL"`.
  - [x] Corregir las dobles barras `//` en `og:url`, `og:image` y `twitter:image`.
  - [x] Reescribir `<title>` y `meta description` con palabras clave reales (_páginas web, tiendas online y sistemas a medida en Chile_).
  - [x] Agregar etiqueta `canonical`.
  - [x] Agregar datos estructurados **JSON-LD** (`ProfessionalService`) para mejorar la presencia en Google _(sumar `FAQPage` cuando se implemente `FAQ.tsx` en Fase 4)_.
- [x] **Crear capa de datos desacoplada (`frontend/src/data/`)**:
  - [x] `types.ts` (contratos TypeScript compatibles con Firestore).
  - [x] `siteConfig.ts` (WhatsApp, ubicación, disponibilidad, textos globales, redes sociales y helper `buildWhatsAppUrl`).
  - [x] `projects.ts` (proyectos con capturas Desktop y espacio para Móvil, orden, categoría, flag para Hero Showcase).
  - [x] `pricing.ts` (planes gancho + escalado desde `$250.000`, beneficios, tiempo estimado, mensaje prellenado de WhatsApp).
  - [x] `faqs.ts` (preguntas frecuentes y respuestas).
  - [x] `testimonials.ts` (estructura lista para reseñas reales de clientes).
- [ ] **Optimizar imágenes (`frontend/public/`)**: _(se realizará al iniciar Fase 2 junto con el Hero Showcase)_
  - [ ] Convertir capturas pesadas (`escuelaula.png`, `homeAJStudio.png`, etc.) a `.webp` liviano.
  - [ ] Generar/agregar **capturas versión móvil** de cada proyecto para el Hero Showcase.

---

## Fase 2 — Nuevo Hero de Conversión + Showcase Dual (PC + Móvil)

**Objetivo:** Impactar en los primeros 5 segundos sin necesidad de scroll, mostrando una propuesta comercial clara + prueba visual real de tus proyectos en escritorio y celular.

- [ ] **Rediseñar `frontend/src/components/sections/Hero.tsx`**:
  - [ ] Titular orientado a negocio + precio ancla o rango (ej. _"Páginas web y sistemas a medida que hacen vender tu negocio, desde $X"_), manteniendo la identidad visual Excalix Code.
  - [ ] Subtítulo concreto: qué desarrollas, para negocios en Chile, con WhatsApp, panel autoadministrable y optimizado para Google.
  - [ ] **Doble CTA:** botón primario llamativo (`Cotizar proyecto` / `Pedir propuesta gratis`) + botón secundario (`Ver proyectos`).
  - [ ] **Micro-barra de confianza:** tiempo de respuesta, modalidad de pago (ej. _50% al inicio y 50% al entregar_) y entrega sin letra chica.
- [ ] **Crear componente interactivo `frontend/src/components/sections/HeroShowcase.tsx` (PC + Móvil sin scroll)**:
  - [ ] Mockup Desktop (ventana de navegador oscura con barra de URL real) + Mockup Móvil superpuesto en la esquina inferior derecha.
  - [ ] Rotación automática suave (cada 4–5 segundos) con `AnimatePresence` de Framer Motion entre los proyectos destacados (_AJ Studio_, _Fletes Jez_, _Escuela ULA_, _Finax_, _Forja_).
  - [ ] Barra de progreso sutil indicando el tiempo restante del slide.
  - [ ] Pausa automática al pasar el mouse.
  - [ ] Selectores/pestañas debajo con nombre del proyecto y tipo (_Reservas_, _Cotizador_, _Web Corporativa_) para cambiar manualmente sin scrollear.
  - [ ] Badge de categoría y enlace directo para visitar el proyecto en vivo.
- [ ] **Actualizar `frontend/src/components/layout/Navbar.tsx`**:
  - [ ] Actualizar enlaces a la nueva estructura: `Beneficios`, `Proyectos`, `Precios`, `Proceso`, `Preguntas`.
  - [ ] Convertir `Hablemos` en un botón CTA de alto contraste (ej. `Cotizar` con punto de disponibilidad activo).
- [x] **Rediseñar `frontend/src/components/sections/Hero.tsx`**:
  - [x] Titular orientado a negocio + precio ancla o rango (ej. _"Páginas web y sistemas a medida que hacen vender tu negocio, desde $X"_), manteniendo la identidad visual Excalix Code.
  - [x] Subtítulo concreto: qué desarrollas, para negocios en Chile, con WhatsApp, panel autoadministrable y optimizado para Google.
  - [x] **Doble CTA:** botón primario llamativo (`Pedir borrador gratis`) + botón secundario (`Ver proyectos`).
  - [x] **Micro-barra de confianza:** tiempo de respuesta, modalidad de pago (ej. _50% al inicio y 50% al entregar_) y entrega sin letra chica.
- [x] **Crear componente interactivo `frontend/src/components/sections/HeroShowcase.tsx` (PC + Móvil sin scroll)**:
  - [x] Mockup Desktop (ventana de navegador oscura con barra de URL real) + Mockup Móvil superpuesto en la esquina inferior derecha.
  - [x] Rotación automática suave (cada 4–5 segundos) con `AnimatePresence` de Framer Motion entre los proyectos destacados (_AJ Studio_, _Fletes Jez_, _Escuela ULA_, _Finax_, _Forja_).
  - [x] Barra de progreso sutil indicando el tiempo restante del slide.
  - [x] Pausa automática al pasar el mouse.
  - [x] Selectores/pestañas debajo con nombre del proyecto para cambiar manualmente sin scrollear.
  - [x] Badge de categoría y enlace directo para visitar el proyecto en vivo.
- [x] **Actualizar `frontend/src/components/layout/Navbar.tsx`**:
  - [x] Actualizar enlaces a la nueva estructura: `Beneficios`, `Proyectos`, `Precios`, `Proceso`, `Preguntas`.
  - [x] Convertir `Hablemos` en un botón CTA de alto contraste (`Cotizar` con punto de disponibilidad activo).

---

## Fase 3 — Secciones de Marketing y Ventas (Bento + Comparativa + Precios)

**Objetivo:** Traducir tu calidad técnica a lenguaje de dueño de negocio y filtrar prospectos antes de que escriban por WhatsApp.

- [x] **Crear `frontend/src/components/sections/Benefits.tsx` — "Qué cambia en tu negocio" (Bento Grid visual)**:
  - [x] _Te escriben directo al WhatsApp_ (mini preview UI de conversación de cliente consultando).
  - [x] _Abre rápido en el celular_ (código propio, sin plantillas pesadas de WordPress).
  - [x] _Tú mismo la editas_ (mini preview de panel cambiando un precio y guardando).
  - [x] _Apareces en Google_ (mini preview de búsqueda local en Google).
  - [x] _Cobros y reservas en línea_ (Webpay / Mercado Pago / agenda automática).
  - [x] Indicar en cada tarjeta desde qué plan viene incluida la función.
- [x] **Crear `frontend/src/components/sections/Comparison.tsx` — "Sin sistema / Solo Instagram vs. Con Excalix Code"**:
  - [x] Columna izquierda (_El problema_): responder _"¿cuánto vale?"_ todo el día, horarios perdidos, cotizaciones lentas, clientes que se van a la competencia.
  - [x] Columna derecha (_Con tu web/sistema_): precios y servicios claros 24/7, reservas/cotizaciones automáticas, mapa/horarios y botón de WhatsApp con el pedido listo.
- [x] **Crear `frontend/src/components/sections/Pricing.tsx` — Planes transparentes con precio "desde"**:
  - [x] **Landing / Web Rápida** (desde `$59.990` — entrega rápida, WhatsApp, Google, responsive).
  - [x] **Web Pyme con Panel** _(Destacada / "Más pedida")_ (desde `$119.990` — panel para editar textos/precios/fotos, SEO local, formulario + WhatsApp).
  - [x] **Tienda Online / Reservas** (desde `$179.990` — catálogo o agenda, Webpay/Mercado Pago, notificaciones).
  - [x] **Sistema a Medida** (desde `$250.000` — software operativo, dashboards, automatizaciones, IA).
  - [x] Conectar cada botón `"Quiero este plan"` a WhatsApp con mensaje prellenado indicando exactamente el plan elegido.
  - [x] Agregar nota clara de modalidad de pago (ej. _50% al inicio / 50% al entregar_ o cuotas) y aclarar que el **dominio y código quedan a nombre del cliente**.

---

## Fase 4 — Confianza, Portafolio Mejorado, FAQ y Conversión Final

**Objetivo:** Eliminar objeciones finales y reordenar la narrativa completa de la página para maximizar cierres.

- [x] **Reordenar flujo completo en `frontend/src/App.tsx`**:
      `Hero (con Showcase PC+Móvil)` → `Beneficios` → `Comparativa` → `Proyectos` → `Precios` → `Testimonios` → `Proceso` → `FAQ` → `Stack (compacto)` → `Contacto` → `Footer`.
- [x] **Mejorar `frontend/src/components/sections/Projects.tsx`**:
  - [x] Agregar filtros por categoría (_Todos_, _Sistemas_, _Webs Corporativas_, _Apps_).
  - [x] Mostrar badge del tipo de solución entregada.
  - [x] Agregar CTA discreto por proyecto: _"¿Algo similar? Cotizar →"_ (conectado a WhatsApp prellenado con el nombre del proyecto).
- [x] **Crear `frontend/src/components/sections/Testimonials.tsx`**:
  - [x] Tarjetas de reseñas reales de clientes (y bloque honesto de respaldo/métricas mientras no existan reseñas cargadas).
  - [ ] Enlace preparado para tu perfil de Google Business cuando esté creado.
- [x] **Crear `frontend/src/components/sections/FAQ.tsx` (acordeón)**:
  - [x] ¿Cómo se paga y cuánto demora la entrega?
  - [x] ¿Qué incluye el precio y qué costos fijos hay al año (dominio/hosting)?
  - [x] ¿Puedo editar los textos y precios yo mismo?
  - [x] ¿El dominio y el código quedan a mi nombre?
  - [x] ¿Hacen sistemas a medida o solo páginas informativas?
- [x] **Compactar `frontend/src/components/sections/Stack.tsx`**:
  - [x] Dejarlo más sobrio y compacto como respaldo técnico al final, sin robar protagonismo a las secciones de venta.
- [x] **Agregar botón flotante de WhatsApp** (componente ligero, con mensaje contextual).
- [x] **Mejorar `frontend/src/components/layout/Footer.tsx`**:
  - [x] Enlaces rápidos por servicio y secciones.
  - [x] Ciudad/país visible (para SEO local).
  - [x] Bloque corto _"En resumen"_ (muy útil para SEO tradicional y motores de IA).
  - [x] Marca tipográfica grande al pie.

---

## Fase 5 — Panel Admin Autoadministrable (`/admin`)

**Recomendación:** Sí conviene implementarlo, **pero después de completar y validar las Fases 1 a 4**.

- Primero validas diseño y textos de venta sin invertir tiempo extra en infraestructura.
- Una vez listo, el propio `/admin` te ahorra tiempo y **funciona como demo real en vivo** para clientes que dudan si podrán editar su web.

### Comparativa de opciones

| Opción                                         | Ventajas                                                                                                                                                   | Consideraciones                                                                  |
| :--------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------- |
| **Firebase (`/admin` propio)** _(Recomendada)_ | Ya usas Firebase en _AJ Studio_, _Fletes Jez_ y _Forja_. Gratis en capa Spark para tu tráfico. Diseño 100% marca Excalix Code (sirve como demo comercial). | Requiere construir las vistas CRUD y reglas de seguridad en Firestore/Storage.   |
| **Sanity.io**                                  | Ya lo conoces por _Escuela ULA_. Studio listo más rápido.                                                                                                  | No tiene la estética propia de Excalix Code para presumirlo como panel a medida. |

### Tareas de la Fase 5

- [x] Definir proveedor definitivo (Firebase `/admin` propio).
- [x] Configurar autenticación segura para administrador (`Firebase Auth` + validación opcional de `VITE_ADMIN_EMAIL`).
- [x] CRUD de **Proyectos**: crear, editar, ocultar, subir capturas Desktop + Móvil (`Firebase Storage`), elegir cuáles aparecen en el **Hero Showcase** y **reordenarlos** con flechas.
- [x] CRUD de **Planes y Precios**: actualizar montos, beneficios, tiempos de entrega y cuál lleva el badge _"Más pedida"_.
- [x] CRUD de **Testimonios y FAQs**: agregar, editar, ocultar y ordenar.
- [x] **Configuración global**: número de WhatsApp, texto del Hero, disponibilidad, redes sociales (incluyendo Instagram) y botón de carga inicial a Firestore.
- [x] **Fallback automático**: si la carga remota tarda o falla (o no hay `.env`), renderizar los datos locales de `src/data/` para que la web nunca quede en blanco.
- [x] **Guía de configuración y reglas de seguridad**: `frontend/FIREBASE_SETUP.md`, `frontend/.env.example` y `frontend/vercel.json`.

---

## Fase 6 — Marketing, Analítica y Posicionamiento (Post-lanzamiento)

**Objetivo:** Atraer tráfico calificado y medir qué convierte mejor.

- [ ] **Crear Google Business Profile (Google Maps)** de _Excalix Code_ y pedir reseñas a clientes actuales (_AJ Studio_, _Fletes Jez_, _Escuela ULA_, etc.) para mostrar el bloque real _"5.0 en Google"_. _(acción externa del usuario)_
- [x] **Instalar analítica (Google Analytics 4)** preparada con `src/utils/analytics.ts` (se activa automáticamente al definir `VITE_GA_MEASUREMENT_ID`):
  - [x] Clics en cada plan de precios (`pricing_plan_click`).
  - [x] Clics por proyecto (`project_click`).
  - [x] Clics totales a WhatsApp (`whatsapp_click`).
- [ ] **Conectar dominio propio** (`.cl` o `.com`) en reemplazo de `excalix-code.vercel.app` para reforzar confianza en tickets medios/altos. _(acción externa del usuario)_
- [ ] **Páginas SEO por servicio/rubro (opcional a futuro)**: rutas como `/paginas-web`, `/tiendas-online`, `/sistemas-a-medida` con `react-router-dom`.

---

## Decisiones confirmadas

1. **Estrategia de precios "desde" (CLP):** Precios gancho bajos para productos rápidos y escalado a sistemas a medida desde `$250.000` (referencia actual: web completa de gimnasio en `$300.000`). Editables en `frontend/src/data/pricing.ts` (y luego desde `/admin`):
   - Landing / Web Rápida: `Desde $59.990`
   - Web Pyme con Panel: `Desde $119.990` _(Más pedida)_
   - Tienda Online / Reservas: `Desde $179.990`
   - Sistema a Medida: `Desde $250.000`
2. **Gancho comercial en el Hero:** _Borrador visual gratis en menos de 24 horas_ (mockup rápido básico antes de pagar).
3. **Ubicación e Instagram:**
   - Ubicación / cobertura: _Santiago, Chile_ (proyectos remotos para todo _Chile y Latinoamérica_, ej. Ecuador).
   - URL de Instagram: pendiente de crear (oculto en Footer mediante `siteConfig.socials.instagram`).
4. **Panel Admin (Fase 5):** Propio en `/admin` usando **Firebase** (Auth + Firestore + Storage).
