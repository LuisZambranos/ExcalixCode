# Guía de configuración de Firebase para Excalix Code (`/admin`)

Esta guía te deja listo el panel `/admin` con **Firebase Authentication + Firestore + Storage**, manteniendo la web pública funcionando con datos locales de respaldo mientras no configures las variables.

---

## 1. Crear el proyecto en Firebase

1. Entra a [Firebase Console](https://console.firebase.google.com/) y haz clic en **Agregar proyecto** (ej. `excalix-code-web`).
2. Puedes desactivar Google Analytics en Firebase (opcional; ya tenemos soporte para GA4 vía `VITE_GA_MEASUREMENT_ID`).
3. Registra una app **Web (`</>`)** y copia el objeto `firebaseConfig`.

## 2. Elegir la región de Firestore

Al crear **Firestore Database** en modo producción:
- **Región recomendada:** `southamerica-west1` (**Santiago, Chile**).
- *¿Por qué?* Tu web es una SPA (Vite + React): Vercel entrega archivos estáticos desde el Edge más cercano y **el navegador del visitante habla directo con Firebase**. Como la mayoría de tus clientes está en Chile, Santiago reduce la latencia frente a EE.UU.

## 3. Habilitar los servicios

1. **Authentication** → *Comenzar* → activar proveedor **Correo electrónico/contraseña**.
   - Ve a la pestaña *Usuarios* y crea tu usuario administrador (ej. `tu-correo@dominio.com`).
2. **Firestore Database** → crear en `southamerica-west1` (Santiago).
3. **Storage** → activar para poder subir capturas **Desktop** y **Móvil** de cada proyecto desde `/admin`.

## 4. Reglas de seguridad recomendadas

Reemplaza `TU_CORREO_ADMIN@gmail.com` por tu correo real.

### Firestore Rules
```rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null && request.auth.token.email == "TU_CORREO_ADMIN@gmail.com";
    }

    match /site/{docId} {
      allow read: if true;
      allow write: if isAdmin();
    }
    match /projects/{docId} {
      allow read: if true;
      allow write: if isAdmin();
    }
    match /pricing/{docId} {
      allow read: if true;
      allow write: if isAdmin();
    }
    match /testimonials/{docId} {
      allow read: if true;
      allow write: if isAdmin();
    }
    match /faqs/{docId} {
      allow read: if true;
      allow write: if isAdmin();
    }
  }
}
```

### Storage Rules
```rules
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /projects/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null
        && request.auth.token.email == "TU_CORREO_ADMIN@gmail.com"
        && request.resource.size < 5 * 1024 * 1024
        && request.resource.contentType.matches('image/.*');
    }
  }
}
```

## 5. Variables de entorno (local y Vercel)

1. Copia `frontend/.env.example` a `frontend/.env` y completa las claves:
   ```env
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   VITE_ADMIN_EMAIL=tu-correo@dominio.com
   VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```
2. Agrega esas mismas variables en **Vercel → Project Settings → Environment Variables** y vuelve a desplegar.

## 6. Primer ingreso a `/admin`

1. Abre `/admin` en tu navegador e inicia sesión con el correo y contraseña creados en Authentication.
2. Ve a la pestaña **Configuración** y haz clic en **"Cargar datos base a Firebase"** para poblar Firestore en 1 clic con todos los proyectos, planes y preguntas actuales.
3. ¡Listo! Desde `/admin` podrás:
   - Subir capturas **Desktop** y **Móvil** para cada proyecto (y reordenarlos o elegir cuáles salen en el **Hero Showcase**).
   - Actualizar precios, beneficios y badge *"Más pedida"*.
   - Agregar reseñas reales de clientes y FAQs.
   - Cambiar WhatsApp, redes (Instagram) y textos globales.
