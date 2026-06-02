import { useState } from 'react'

export default function Cumple() {
  const [velas, setVelas] = useState(Array(5).fill(true))
  const todas = velas.every(v => !v)

  const apagarVela = (i) => {
    setVelas(prev => {
      const next = [...prev]
      next[i] = false
      return next
    })
  }

  const reiniciar = () => setVelas(Array(5).fill(true))

  return (
    <div className="max-w-xl mx-auto px-5 py-16 animate-fade-up text-center">

      <div className="flex justify-center gap-3 text-rose-300 text-xl mb-4 select-none">🎀 🎂 🎀</div>
      <h1 className="font-display italic text-4xl md:text-5xl text-rose-800 font-light mb-2">
        Feliz Cumpleaños
      </h1>
      <h2 className="font-display italic text-2xl text-rose-500 mb-8">Jackeline Siavichay</h2>

      {/* Pastel interactivo */}
      <div className="bg-white rounded-3xl border border-rose-100 p-8 mb-8 shadow-sm shadow-rose-50">
        <p className="font-ui text-xs text-rose-300 uppercase tracking-widest mb-6">
          {todas ? '🎉 ¡Pidió un deseo!' : 'Haz clic en las velas para apagarlas'}
        </p>

        {/* Velas */}
        <div className="flex justify-center gap-4 mb-4">
          {velas.map((encendida, i) => (
            <button
              key={i}
              onClick={() => encendida && apagarVela(i)}
              title={encendida ? 'Apagar vela' : 'Apagada'}
              className="flex flex-col items-center gap-1 cursor-pointer group focus:outline-none"
            >
              {/* llama */}
              <span className={`text-xl transition-all duration-300 ${encendida ? 'opacity-100 animate-heartbeat' : 'opacity-0 h-0'}`}>
                🔥
              </span>
              {/* vela */}
              <span className="text-2xl group-hover:scale-110 transition-transform">🕯️</span>
            </button>
          ))}
        </div>

        {todas && (
          <div className="mt-4 animate-fade-up">
            <p className="font-display italic text-2xl text-rose-600 mb-2">
              ¡Que todos tus deseos se cumplan! 🎉
            </p>
            <p className="font-body text-rose-700/70 text-base leading-relaxed">
              Que este nuevo año de vida esté lleno de la gracia y el cuidado de Dios.
            </p>
            <button
              onClick={reiniciar}
              className="mt-4 text-xs font-ui text-rose-300 border border-rose-100 rounded-full px-4 py-1.5 hover:bg-rose-50 transition-colors"
            >
              Volver a soplar ↺
            </button>
          </div>
        )}
      </div>

      {/* Carta */}
      {/* <div className="bg-white rounded-3xl border border-rose-100 p-8 shadow-sm shadow-rose-50 text-left space-y-4">
        <p className="font-body text-[1.1rem] text-rose-900/80">
          En tu cumpleaños quiero recordarte algo muy especial:
        </p>
        <p className="font-body text-[1.1rem] leading-relaxed text-rose-900/70">
          El día que naciste, el mundo ganó algo que no sabía que necesitaba —
          tu sonrisa, tu fuerza, tu corazón enorme.
        </p>
        <p className="font-body text-[1.1rem] leading-relaxed text-rose-900/70">
          Dios te formó con propósito y te conoce por nombre.
          Que este año sea de nuevas cosas hermosas para ti.
        </p>

        <div className="pt-4 border-t border-rose-100 text-center">
          <p className="font-display italic text-rose-400 text-base">feliz cumpleaños,</p>
          <span className="text-3xl text-rose-500 inline-block mt-2 animate-heartbeat">♡</span>
        </div>
      </div> */}

      <div className="text-center mt-10 text-rose-200 select-none text-lg">🎈 ✦ 🎈</div>
    </div>
  )
}
