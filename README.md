# 🌸 Para Jackeline — jackie.boxvisoft.com

Proyecto React + Vite + Tailwind CSS, listo para desplegar en Vercel.

---

## ⚡ Instalación local

```bash
cd jackie-app
npm install
npm run dev
```

Abre http://localhost:5173

---

## 🚀 Desplegar en Vercel

### Opción A — Interfaz web (más fácil)
1. Sube esta carpeta a un repositorio GitHub
2. Ve a https://vercel.com/new
3. Conecta el repo → Vercel detecta Vite automáticamente
4. En **Settings → Domains** agrega: `jackie.boxvisoft.com`
5. Vercel te dará un registro CNAME → agrégalo en tu DNS de boxvisoft.com

### Opción B — Vercel CLI
```bash
npm i -g vercel
cd jackie-app
vercel --prod
```

---

## 🌐 Configurar dominio en Vercel

En el panel de Vercel → Settings → Domains:
- Agrega `jackie.boxvisoft.com`
- Vercel te pide agregar en tu DNS: `CNAME jackie → cname.vercel-dns.com`

---

## 📁 Estructura del proyecto

```
jackie-app/
├── public/
│   ├── favicon.svg          ← Reemplaza con tu ícono
│   ├── robots.txt           ← Listo para indexación
│   ├── sitemap.xml          ← Actualiza fechas si quieres
│   └── site.webmanifest     ← PWA config
├── src/
│   ├── components/
│   │   ├── Layout.jsx       ← Wrapper general
│   │   ├── Navbar.jsx       ← Menú hamburguesa
│   │   └── PetalsBg.jsx     ← Pétalos decorativos de fondo
│   ├── data/
│   │   └── versiculos.js    ← 30 versículos (edítalos)
│   ├── pages/
│   │   ├── Home.jsx         ← Página principal
│   │   ├── Carta.jsx        ← Carta para ti
│   │   ├── Cumple.jsx       ← Carta de cumpleaños
│   │   ├── Fotos.jsx        ← Galería de fotos
│   │   ├── Versiculo.jsx    ← Versículo del día
│   │   ├── Juegos.jsx       ← Minijuegos
│   │   └── NotFound.jsx     ← Página 404
│   ├── App.jsx              ← Rutas
│   ├── main.jsx             ← Entry point
│   └── index.css            ← Tailwind + estilos globales
├── index.html               ← SEO completo (Open Graph, Schema.org)
├── vercel.json              ← Config SPA routing + headers
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 📸 Agregar fotos reales

1. Coloca las imágenes en `/public/fotos/`
2. Abre `src/pages/Fotos.jsx`
3. Edita el array `galeria`:

```js
const galeria = [
  {
    id: 1,
    src: '/fotos/foto1.jpg',  // ← ruta desde /public
    alt: 'Descripción para SEO',
    caption: 'Tu mensaje aquí',
    emoji: '📷',
  },
  // ...
]
```

---

## ✦ SEO incluido

- Meta tags primarios (title, description, keywords)
- Open Graph (WhatsApp, Facebook preview)
- Twitter Card
- Schema.org JSON-LD
- canonical URL → jackie.boxvisoft.com
- robots.txt + sitemap.xml
- Headers de seguridad (vercel.json)
- Cache headers para assets

---

## 🎨 Personalizar

- **Colores**: `tailwind.config.js` → sección `colors`
- **Fuentes**: `tailwind.config.js` → sección `fontFamily` + `index.html`
- **Versículos**: `src/data/versiculos.js`
- **Menú items**: `src/components/Navbar.jsx` → array `navItems`
