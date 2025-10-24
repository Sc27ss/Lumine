# Lúmine Academy — Ready for Vercel

Este proyecto está preparado con Vite + React + Tailwind y tiene un botón funcional de WhatsApp.
Contenido incluido:
- `src/UserComponent.jsx` — el código que subiste (revísalo).
- `src/components/WhatsAppButton.jsx` — botón flotante que abre WhatsApp (wa.me) con un mensaje.
- `src/config.js` — cambia `WHATSAPP_PHONE` y `WHATSAPP_MESSAGE` aquí o usa variables de entorno en Vercel.
- Configuración correcta de Tailwind (`tailwind.config.cjs`, `postcss.config.cjs`).
- `package.json` y `vite.config.js` listos para deploy.

## Cómo usar localmente
1. Instala Node.js (16+).  
2. Desde la carpeta del proyecto ejecuta:
```
npm install
npm run dev
```
3. Abre `http://localhost:5173`.

## Despliegue en Vercel
- Crea un nuevo proyecto en Vercel desde el repositorio de GitHub.
- Comando de build: `npm run build` (Vercel lo detecta automáticamente).
- Output directory: `dist`.

### Opcional: Usar variable de entorno para el número de WhatsApp
Puedes configurar `WHATSAPP_PHONE` y `WHATSAPP_MESSAGE` en las Environment Variables de Vercel, y modificar `src/config.js` para leer de `process.env` si lo deseas. Por ahora el número por defecto es `573001234567` (ejemplo Colombia).

## Importante — Asegúrate de cambiar el teléfono
Edita `src/config.js` y pon tu número real en formato internacional sin el signo `+`. Ejemplo: `57300xxxxxxx` para Colombia (+57 300 xxxx xxx).

Si quieres, puedo:
- Reemplazar el número por la variable de entorno y dejar instrucciones para Vercel.
- Convertir el proyecto a Next.js si prefieres.