import { useState } from 'react'

// ──── JUEGO 1: Pétalos ────────────────────────────────
const frases = [
  "Dios te cuida...",
  "...cada día,",
  "cada momento,",
  "cada suspiro.",
  "Eres amada",
  "sin condiciones.",
  "No estás sola —",
  "¡Él tiene cuidado de ti! ♡",
]

const petalColors = [
  '#f5b3c6','#f9d4df','#ed80a3','#f5c8d4',
  '#fce8ee','#e8a4ba','#f2bece','#fad4e0',
]

function JuegoPetalos() {
  const [caidos, setCaidos]   = useState([])
  const [ultimo, setUltimo]   = useState(null)
  const [celebrar, setCelebrar] = useState(false)

  const total = frases.length
  const listo = caidos.length === total

  const quitarPetalo = (i) => {
    if (caidos.includes(i)) return
    const next = [...caidos, i]
    setCaidos(next)
    setUltimo(i)
    if (next.length === total) {
      setTimeout(() => setCelebrar(true), 400)
    }
  }

  const reiniciar = () => { setCaidos([]); setUltimo(null); setCelebrar(false) }

  // Posiciones circulares de los pétalos
  const cx = 100, cy = 100, dist = 60
  const posiciones = frases.map((_, i) => {
    const ang = (360 / total) * i
    const rad = (ang * Math.PI) / 180
    return { x: cx + Math.cos(rad) * dist, y: cy + Math.sin(rad) * dist, ang }
  })

  return (
    <div className="bg-white rounded-3xl border border-rose-100 p-6 shadow-sm shadow-rose-50 text-center">
      <p className="font-display italic text-2xl text-rose-700 mb-1">La flor de los mensajes</p>
      <p className="font-ui text-xs text-rose-300 mb-5">
        {listo ? '¡Descubriste el mensaje! 🎉' : 'Toca cada pétalo para leer el mensaje'}
      </p>

      {/* SVG de la flor */}
      <div className="flex justify-center mb-5">
        <svg viewBox="0 0 200 200" className="w-48 h-48 overflow-visible">
          {posiciones.map(({ x, y, ang }, i) => {
            const caido = caidos.includes(i)
            return (
              <g
                key={i}
                onClick={() => quitarPetalo(i)}
                style={{
                  transform: `rotate(${ang}deg)`,
                  transformOrigin: `${cx}px ${cy}px`,
                  cursor: caido ? 'default' : 'pointer',
                  opacity: caido ? 0 : 1,
                  transition: 'opacity 0.4s ease',
                }}
              >
                <ellipse
                  cx={cx + dist}
                  cy={cy}
                  rx={18}
                  ry={30}
                  fill={petalColors[i % petalColors.length]}
                  stroke="#f9a8be"
                  strokeWidth="0.6"
                />
                <text
                  x={cx + dist}
                  y={cy + 4}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#c4607a"
                  style={{ transform: `rotate(${-ang}deg)`, transformOrigin: `${cx + dist}px ${cy}px` }}
                  fontFamily="DM Sans, sans-serif"
                >
                  {i + 1}
                </text>
              </g>
            )
          })}

          {/* Centro de la flor */}
          <circle cx={cx} cy={cy} r={22} fill="#fce8ee" stroke="#f5b3c6" strokeWidth="1" />
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize="16" fill="#e05080">♡</text>
        </svg>
      </div>

      {/* Mensaje del último pétalo */}
      <div className="min-h-10 mb-4">
        {ultimo !== null && (
          <p className={`font-display italic text-xl transition-all duration-300
            ${celebrar ? 'text-rose-600 text-2xl' : 'text-rose-800'}`}>
            {celebrar ? '¡Dios tiene cuidado de ti! ✦' : frases[ultimo]}
          </p>
        )}
        {ultimo === null && (
          <p className="font-ui text-sm text-rose-200">Toca un pétalo...</p>
        )}
      </div>

      {listo && (
        <button
          onClick={reiniciar}
          className="text-xs font-ui text-rose-400 border border-rose-100 rounded-full px-4 py-1.5 hover:bg-rose-50 transition-colors"
        >
          Volver a jugar ↺
        </button>
      )}
    </div>
  )
}

// ──── JUEGO 2: Memoria de versículos ──────────────────
const pares = [
  { id: 1, texto: '1 Pedro 5:7', par: 'Él tiene cuidado de ti' },
  { id: 2, texto: 'Jer 29:11',   par: 'Planes de paz' },
  { id: 3, texto: 'Fil 4:13',    par: 'Todo lo puedo en Cristo' },
  { id: 4, texto: 'Sal 23:1',    par: 'El Señor es mi pastor' },
]

function crearTablero() {
  const cartas = [
    ...pares.map(p => ({ uid: `a-${p.id}`, id: p.id, texto: p.texto })),
    ...pares.map(p => ({ uid: `b-${p.id}`, id: p.id, texto: p.par })),
  ]
  // shuffle
  for (let i = cartas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cartas[i], cartas[j]] = [cartas[j], cartas[i]]
  }
  return cartas
}

function JuegoMemoria() {
  const [tablero, setTablero]       = useState(crearTablero)
  const [voltead, setVoltead]       = useState([])
  const [matched, setMatched]       = useState([])
  const [bloqueado, setBloqueado]   = useState(false)

  const voltear = (uid) => {
    if (bloqueado) return
    if (voltead.includes(uid) || matched.some(m => tablero.find(c => c.uid === uid)?.id === m)) return

    const siguientes = [...voltead, uid]
    setVoltead(siguientes)

    if (siguientes.length === 2) {
      setBloqueado(true)
      const [a, b] = siguientes.map(u => tablero.find(c => c.uid === u))
      if (a.id === b.id) {
        setMatched(prev => [...prev, a.id])
        setVoltead([])
        setBloqueado(false)
      } else {
        setTimeout(() => { setVoltead([]); setBloqueado(false) }, 900)
      }
    }
  }

  const ganado = matched.length === pares.length

  return (
    <div className="bg-white rounded-3xl border border-rose-100 p-6 shadow-sm shadow-rose-50 text-center">
      <p className="font-display italic text-2xl text-rose-700 mb-1">Memoria de versículos</p>
      <p className="font-ui text-xs text-rose-300 mb-5">
        {ganado ? '¡Encontraste todos los pares! 🎉' : 'Encuentra los pares que van juntos'}
      </p>

      <div className="grid grid-cols-4 gap-2 mb-4">
        {tablero.map(carta => {
          const isVolta  = voltead.includes(carta.uid)
          const isMatch  = matched.includes(carta.id)
          const visible  = isVolta || isMatch

          return (
            <button
              key={carta.uid}
              onClick={() => voltear(carta.uid)}
              className={`aspect-square rounded-xl text-[0.62rem] font-ui leading-tight p-1 transition-all duration-300 border
                ${isMatch
                  ? 'bg-rose-100 border-rose-300 text-rose-600 cursor-default scale-95'
                  : visible
                    ? 'bg-rose-50 border-rose-200 text-rose-700'
                    : 'bg-rose-500 border-rose-400 text-rose-500 hover:bg-rose-400 cursor-pointer'
                }`}
            >
              {visible ? carta.texto : '♡'}
            </button>
          )
        })}
      </div>

      {ganado && (
        <div className="animate-fade-up">
          <p className="font-display italic text-rose-500 text-lg mb-3">¡Excelente, Jackie! ✦</p>
          <button
            onClick={() => { setTablero(crearTablero()); setVoltead([]); setMatched([]); setBloqueado(false) }}
            className="text-xs font-ui text-rose-400 border border-rose-100 rounded-full px-4 py-1.5 hover:bg-rose-50 transition-colors"
          >
            Jugar de nuevo ↺
          </button>
        </div>
      )}
    </div>
  )
}

// ──── JUEGO 3: Soplo de gratitud (juego de arrastre) ──────────────────
// ──── JUEGO 3: Jardín de la gratitud ──────────────────
function JuegoGratitud() {
  const flores = [
    "Mi fe ✝️", "Mi salud 💪", "Mi hogar 🏠", "Mis amigos 👭",
    "Un nuevo día ☀️", "Perdón 🕊️", "Esperanza 🌈", "Paz interior 🤍"
  ]
  const [recogidas, setRecogidas] = useState([])
  const [ultima, setUltima] = useState(null)

  const recogerFlor = (flor) => {
    if (recogidas.includes(flor)) return
    const nuevas = [...recogidas, flor]
    setRecogidas(nuevas)
    setUltima(flor)
  }

  const completo = recogidas.length === flores.length

  return (
    <div className="bg-white rounded-3xl border border-emerald-100 p-6 shadow-sm text-center">
      <p className="font-display italic text-2xl text-emerald-700 mb-1">🌸 Jardín de gratitud</p>
      <p className="font-ui text-xs text-emerald-300 mb-5">
        {completo ? '🙏 ¡Corazón agradecido! 🙏' : 'Toca cada flor y da gracias'}
      </p>

      <div className="grid grid-cols-4 gap-3 mb-5">
        {flores.map(flor => (
          <button
            key={flor}
            onClick={() => recogerFlor(flor)}
            disabled={recogidas.includes(flor)}
            className={`p-3 rounded-2xl text-sm font-ui transition-all
              ${recogidas.includes(flor)
                ? 'bg-emerald-100 text-emerald-400 line-through cursor-default'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 cursor-pointer'
              }`}
          >
            {flor}
          </button>
        ))}
      </div>

      {ultima && !completo && (
        <p className="text-emerald-600 text-sm italic">
          Gracias, Dios, por {ultima.toLowerCase()} ✨
        </p>
      )}

      {completo && (
        <div>
          <p className="font-display text-emerald-600 text-lg mb-3">
            "Dad gracias en todo" — 1 Tesalonicenses 5:18
          </p>
          <button
            onClick={() => setRecogidas([])}
            className="text-xs font-ui text-emerald-400 border border-emerald-100 rounded-full px-4 py-1.5 hover:bg-emerald-50"
          >
            Volver a agradecer ↺
          </button>
        </div>
      )}
    </div>
  )
}

// ──── JUEGO 4: Puzzle de la bondad ─────────────────────
function JuegoPuzzle() {
  // Imagen dividida en 6 piezas (3x2)
  const piezasIniciales = [
    { id: 0, ordenCorrecto: 0, texto: "Dios",        mensaje: "Dios te creó con un propósito único" },
    { id: 1, ordenCorrecto: 1, texto: "te",          mensaje: "Él está contigo en cada paso" },
    { id: 2, ordenCorrecto: 2, texto: "ama",         mensaje: "Su amor nunca falla" },
    { id: 3, ordenCorrecto: 3, texto: "y nunca",     mensaje: "Nunca te dejará ni te abandonará" },
    { id: 4, ordenCorrecto: 4, texto: "te dejará",   mensaje: "Eres su hija preciosa" },
    { id: 5, ordenCorrecto: 5, texto: "♡",           mensaje: "¡Eres profundamente amada!" }
  ]

  // Mezclar piezas al inicio
  const mezclarPiezas = () => {
    const mezcladas = [...piezasIniciales]
    for (let i = mezcladas.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[mezcladas[i], mezcladas[j]] = [mezcladas[j], mezcladas[i]]
    }
    return mezcladas.map((p, idx) => ({ ...p, posActual: idx }))
  }

  const [piezas, setPiezas] = useState(mezclarPiezas)
  const [seleccionada, setSeleccionada] = useState(null)
  const [completado, setCompletado] = useState(false)
  const [mensajeFinal, setMensajeFinal] = useState("")

  // Verificar si el puzzle está completo
  const verificarCompletado = (nuevasPiezas) => {
    const completo = nuevasPiezas.every(p => p.posActual === p.ordenCorrecto)
    if (completo && !completado) {
      setCompletado(true)
      setMensajeFinal("✨ ¡Armaste el mensaje de Dios para ti! ✨")
    }
    return completo
  }

  // Intercambiar dos piezas
  const intercambiar = (index) => {
    if (completado) return

    if (seleccionada === null) {
      setSeleccionada(index)
    } else {
      const nuevasPiezas = [...piezas]
      const tempPos = nuevasPiezas[seleccionada].posActual
      nuevasPiezas[seleccionada].posActual = nuevasPiezas[index].posActual
      nuevasPiezas[index].posActual = tempPos

      // Ordenar por posición actual para mostrar correctamente
      nuevasPiezas.sort((a, b) => a.posActual - b.posActual)
      setPiezas(nuevasPiezas)
      setSeleccionada(null)
      verificarCompletado(nuevasPiezas)
    }
  }

  const reiniciar = () => {
    setPiezas(mezclarPiezas())
    setSeleccionada(null)
    setCompletado(false)
    setMensajeFinal("")
  }

  // Mostrar mensaje de la pieza seleccionada
  const piezaSeleccionadaInfo = seleccionada !== null ? piezas[seleccionada] : null

  return (
    <div className="bg-white rounded-3xl border border-indigo-100 p-6 shadow-sm shadow-indigo-50 text-center">
      <p className="font-display italic text-2xl text-indigo-700 mb-1">🧩 Puzzle de la bondad</p>
      <p className="font-ui text-xs text-indigo-300 mb-5">
        {completado ? '🎉 ¡Mensaje completo! 🎉' : 'Toca una pieza y luego otra para intercambiarlas'}
      </p>

      {/* Grid del puzzle 3x2 */}
      <div className="grid grid-cols-3 gap-2 mb-4 max-w-md mx-auto">
        {piezas.map((pieza, idx) => (
          <button
            key={pieza.id}
            onClick={() => intercambiar(idx)}
            className={`aspect-square rounded-xl font-display text-lg font-bold transition-all duration-200
              ${completado
                ? 'bg-indigo-100 text-indigo-600 cursor-default'
                : seleccionada === idx
                  ? 'bg-indigo-300 text-white scale-95 shadow-lg'
                  : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 cursor-pointer border-2 border-indigo-200'
              }`}
          >
            {pieza.texto}
          </button>
        ))}
      </div>

      {/* Mensaje de la pieza seleccionada */}
      {piezaSeleccionadaInfo && !completado && (
        <div className="bg-indigo-50 rounded-xl p-3 mb-4 animate-fade-up">
          <p className="text-indigo-600 text-sm italic">
            💭 {piezaSeleccionadaInfo.mensaje}
          </p>
        </div>
      )}

      {/* Mensaje final */}
      {completado && (
        <div className="animate-fade-up">
          <div className="bg-gradient-to-r from-indigo-50 to-rose-50 rounded-xl p-4 mb-4">
            <p className="font-display text-indigo-700 text-lg mb-2">
              {mensajeFinal}
            </p>
            <p className="text-indigo-500 text-sm italic">
              "Con amor eterno te he amado" — Jeremías 31:3
            </p>
          </div>
          <button
            onClick={reiniciar}
            className="text-xs font-ui text-indigo-400 border border-indigo-100 rounded-full px-4 py-1.5 hover:bg-indigo-50 transition-colors"
          >
            Volver a armar ↺
          </button>
        </div>
      )}

      {/* Indicador de progreso */}
      {!completado && (
        <div className="mt-3">
          <div className="w-full bg-indigo-100 rounded-full h-1.5 max-w-xs mx-auto">
            <div 
              className="bg-indigo-400 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${(piezas.filter(p => p.posActual === p.ordenCorrecto).length / piezas.length) * 100}%` }}
            />
          </div>
          <p className="text-xs text-indigo-300 mt-1">
            {piezas.filter(p => p.posActual === p.ordenCorrecto).length} de {piezas.length} piezas en su lugar
          </p>
        </div>
      )}
    </div>
  )
}

// ──── PÁGINA PRINCIPAL ────────────────────────────────
export default function Juegos() {
  return (
    <div className="max-w-xl mx-auto px-5 py-16 animate-fade-up">

      <div className="text-center mb-10">
        <div className="flex justify-center gap-3 text-rose-300 text-xl mb-4 select-none">🎮 ✦ 🎮</div>
        <h1 className="font-display italic text-4xl md:text-5xl text-rose-800 font-light mb-2">
          Minijuegos
        </h1>
        <p className="font-body text-rose-600/60 text-lg">Un poco de diversión para ti, Jackie</p>
      </div>

      <div className="space-y-6">
        <JuegoPetalos />
        <JuegoMemoria />
        <JuegoGratitud />
        <JuegoPuzzle  />
      </div>

      <div className="text-center mt-10 text-rose-200 select-none text-lg">✦ 🌸 ✦</div>
    </div>
  )
}
