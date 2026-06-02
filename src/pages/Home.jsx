import { Link } from 'react-router-dom'
import { useState } from 'react'

const secciones = [
  { to: '/carta', emoji: '💌', label: 'Carta para ti', desc: 'Un mensaje guardado desde el corazón' },
  // { to: '/cumple', emoji: '🎂', label: 'Carta de cumple', desc: 'Para ese día tan especial tuyo' },
  // { to: '/fotos', emoji: '📷', label: 'Fotos', desc: 'Recuerdos que no se olvidan' },
  { to: '/versiculo', emoji: '✦', label: 'Versículo diario', desc: 'Una palabra de Dios para cada día' },
  { to: '/juegos', emoji: '🎮', label: 'Minijuegos', desc: 'Un poco de diversión para ti' },
]

export default function Home() {
  const [hovered, setHovered] = useState(null)

  return (
    <div className="max-w-2xl mx-auto px-5 py-16 text-center animate-fade-up">

      {/* Hero */}
      <div className="mb-14">
        <div className="flex justify-center gap-4 text-3xl mb-6 opacity-60 select-none">
          <span>✿</span>
          <span className="animate-heartbeat inline-block text-rose-400">♡</span>
          <span>✿</span>
        </div>

        <h1 className="font-display text-5xl md:text-6xl font-light italic text-rose-800 leading-tight mb-4">
          Para ti,<br />
          <span className="text-rose-500">Jacqueline</span>
        </h1>

        <p className="font-body text-lg text-rose-700/70 leading-relaxed max-w-md mx-auto">
          Este pequeño rincón del internet es solo tuyo —<br />
          guardado con mucho cariño.
        </p>

        <div className="mt-6 flex justify-center">
          <span className="text-xs font-ui tracking-[0.2em] uppercase text-rose-300">
            "Échale toda tu ansiedad a Él, porque Él cuida de ti."
          </span>
        </div>
        <p className="text-xs font-ui text-rose-200 mt-1">— 1 Pedro 5:7</p>
      </div>

      {/* Grid de secciones */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {secciones.map(({ to, emoji, label, desc }) => (
          <Link
            key={to}
            to={to}
            onMouseEnter={() => setHovered(to)}
            onMouseLeave={() => setHovered(null)}
            className={`group relative flex flex-col items-center gap-2 p-6 rounded-3xl border transition-all duration-300 text-center
              ${hovered === to
                ? 'border-rose-300 bg-white shadow-xl shadow-rose-100 -translate-y-1'
                : 'border-rose-100/60 bg-white/60 hover:border-rose-200'
              }`}
          >
            <span className={`text-3xl transition-transform duration-300 ${hovered === to ? 'scale-110' : ''}`}>
              {emoji}
            </span>
            <span className="font-display italic text-xl text-rose-700">{label}</span>
            <span className="font-ui text-xs text-rose-400/80 leading-relaxed">{desc}</span>

            <span className={`absolute bottom-3 right-4 text-rose-300 text-sm transition-all duration-300
              ${hovered === to ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`}>
              →
            </span>
          </Link>
        ))}
      </div>

      {/* Footer decorativo */}
      <div className="mt-16 text-rose-200 text-sm font-ui flex items-center justify-center gap-3">
        <span>✦</span>
        <span>jackie.boxvisoft.com</span>
        <span>✦</span>
      </div>
    </div>
  )
}
