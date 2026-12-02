# AgroPulse Web — Sitio Oficial de Promoción y Acceso

Sitio web oficial, ligero y moderno para presentar **AgroPulse**, captar solicitudes de demostración (WhatsApp / correo) y dirigir a clientes existentes hacia la aplicación productiva.

## 1. Personalizar tus datos en 1 minuto

Abre **`src/config/siteConfig.js`** y actualiza:
- `links.appUrl`: la URL real de tu app AgroPulse (ej. `https://app.agropulse.mx` o tu URL de Render).
- `links.whatsappNumber`: tu WhatsApp comercial con código de país sin `+` ni espacios (ej. `526671234567`).
- `links.phoneDisplay`, `links.email` y `links.location`.

## 2. Ejecutar en local

```bash
npm install
npm run dev
```

## 3. Compilar para producción

```bash
npm run lint
npm run build
```

La carpeta generada `dist/` queda lista para publicarse en:
- **Render Static Site** (ya incluye `render.yaml`)
- **Vercel** (ya incluye `vercel.json`)
- **Netlify / Cloudflare Pages** (build command: `npm run build`, publish directory: `dist`)

Conecta tu dominio propio (por ejemplo `agropulse.mx` para esta web y `app.agropulse.mx` apuntando a tu aplicación AgroPulse).
