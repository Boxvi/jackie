// ╔══════════════════════════════════════════════════╗
// ║  FOTOS — Para agregar fotos reales:              ║
// ║  1. Pon tus imágenes en /public/fotos/           ║
// ║  2. Edita el array `galeria` abajo               ║
// ║  3. Agrega src, alt y el mensaje que quieras     ║
// ╚══════════════════════════════════════════════════╝

const galeria = [
  {
    id: 1,
    src: null, // '/fotos/foto1.jpg'
    alt: 'Un recuerdo especial',
    caption: 'Un momento guardado para siempre ✦',
    emoji: '📷',
  },
  {
    id: 2,
    src: null,
    alt: 'Otro recuerdo',
    caption: 'Aquí irá otro recuerdo bonito',
    emoji: '🌸',
  },
  {
    id: 3,
    src: null,
    alt: 'Momento especial',
    caption: 'Cada foto cuenta una historia',
    emoji: '🌷',
  },
]

function FotoCard({ item }) {
  return (
    <div className="group bg-white rounded-3xl border border-rose-100 overflow-hidden shadow-sm hover:shadow-md hover:shadow-rose-100 transition-all duration-300 hover:-translate-y-1">
      {/* Imagen o placeholder */}
      <div className="aspect-square bg-gradient-to-br from-blush-50 to-rose-50 flex items-center justify-center relative overflow-hidden">
        {item.src ? (
          <img
            src={item.src}
            alt={item.alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 opacity-40">
            <span className="text-4xl">{item.emoji}</span>
            <span className="font-ui text-xs text-rose-400 text-center px-4">
              Aquí irá tu foto
            </span>
          </div>
        )}
      </div>

      {/* Caption */}
      <div className="p-4 text-center">
        <p className="font-body italic text-rose-700 text-base">{item.caption}</p>
      </div>
    </div>
  )
}

export default function Fotos() {
  return (
    <div className="max-w-2xl mx-auto px-5 py-16 animate-fade-up">

      <div className="text-center mb-10">
        <div className="flex justify-center gap-3 text-rose-300 text-xl mb-4 select-none">📷 ✦ 📷</div>
        <h1 className="font-display italic text-4xl md:text-5xl text-rose-800 font-light mb-2">
          PROXIMAMENTE ^^
        </h1>
        <p className="font-body text-rose-600/60 text-lg">
          Momentos que el tiempo no borrará
        </p>
      </div>

      

      <div className="text-center mt-10 text-rose-200 select-none text-lg">✦ 🌸 ✦</div>
    </div>
  )
}


// {/* Galería */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//         {galeria.map(item => (
//           <FotoCard key={item.id} item={item} />
//         ))}

//         {/* Tarjeta para agregar más */}
//         <div className="bg-rose-50/60 rounded-3xl border border-dashed border-rose-200 flex flex-col items-center justify-center py-12 gap-3 opacity-50">
//           <span className="text-3xl">➕</span>
//           <p className="font-ui text-xs text-rose-400 text-center px-6">
//             Agrega más fotos editando<br/>el archivo <code className="bg-rose-100 px-1 rounded">Fotos.jsx</code>
//           </p>
//         </div>
//       </div>