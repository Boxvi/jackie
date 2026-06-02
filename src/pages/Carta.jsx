export default function Carta() {
  return (
    <div className="max-w-xl mx-auto px-5 py-16 animate-fade-up">

      {/* Cabecera */}
      <div className="text-center mb-10">
        <div className="flex justify-center gap-3 text-rose-300 text-xl mb-4 select-none">✿ ❀ ✿</div>
        <h1 className="font-display italic text-4xl md:text-5xl text-rose-800 font-light mb-2">
          Carta para ti
        </h1>
        <p className="font-ui text-xs tracking-widest uppercase text-rose-300">con todo el cariño del mundo</p>
      </div>

      {/* Versículo */}
      <div className="bg-white border-l-4 border-rose-400 rounded-r-2xl p-6 mb-8 shadow-sm shadow-rose-50">
        <p className="font-display italic text-xl text-rose-800 leading-relaxed mb-2">
          "Échad toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros."
        </p>
        <p className="font-ui text-xs text-rose-400 uppercase tracking-wider">— 1 Pedro 5:7</p>
      </div>

      {/* Carta */}
      <div className="bg-white rounded-3xl border border-rose-100 p-8 shadow-sm shadow-rose-50 space-y-5">
        <p className="font-body text-[1.1rem] leading-relaxed text-rose-900/80">
          Jackeline,
        </p>
        <p className="font-body text-[1.1rem] leading-relaxed text-rose-900/70">
          Hay personas que llegan a la vida como una flor inesperada —
          en el momento exacto, en el lugar correcto.
          Tú eres esa persona para mí.
        </p>
        {/* <p className="font-body text-[1.1rem] leading-relaxed text-rose-900/70">
          En los días donde el peso del mundo parece demasiado,
          recuerda que hay un Padre que conoce tu nombre, cuenta tus
          lágrimas y cuida cada detalle de tu historia. Él dice:
          <em className="text-rose-500"> "deposita eso aquí, yo lo sostengo."</em>
        </p> */}
        <p className="font-body text-[1.1rem] leading-relaxed text-rose-900/70">
          No es poca cosa ser tú. Es un regalo enorme.
        </p>

        {/* Firma */}
        <div className="pt-4 border-t border-rose-100 text-center">
          <p className="font-display italic text-rose-400 text-base">con todo el afecto,</p>
          <span className="text-3xl text-rose-500 inline-block mt-2 animate-heartbeat">♡</span>
        </div>
      </div>

      {/* Decoración footer */}
      <div className="text-center mt-10 text-rose-200 select-none text-lg">✦ ✿ ✦</div>
    </div>
  )
}
