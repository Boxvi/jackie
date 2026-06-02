import { useState, useEffect, useCallback } from 'react'
import { formatReferencia } from '../data/libros'

const API_URL = 'https://bolls.life/get-random-verse/BTX3/'

const MESES = [
  'enero','febrero','marzo','abril','mayo','junio',
  'julio','agosto','septiembre','octubre','noviembre','diciembre'
]

// Limpia caracteres de notas al pie que trae la API (°, *, †, etc.)
function limpiarTexto(texto = '') {
  return texto.replace(/[°*†‡§¶]/g, '').replace(/\s+/g, ' ').trim()
}

const IDLE    = 'idle'
const LOADING = 'loading'
const ERROR   = 'error'
const SUCCESS = 'success'

export default function Versiculo() {
  const hoy      = new Date()
  const fechaStr = `${hoy.getDate()} de ${MESES[hoy.getMonth()]} de ${hoy.getFullYear()}`

  const [verso,     setVerso]     = useState(null)
  const [estado,    setEstado]    = useState(IDLE)
  const [animKey,   setAnimKey]   = useState(0)
  const [historial, setHistorial] = useState([])  // versículos vistos esta sesión
  const [histIdx,   setHistIdx]   = useState(-1)  // -1 = último obtenido

  const fetchVerso = useCallback(async () => {
    setEstado(LOADING)
    try {
      const res = await fetch(API_URL)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      const nuevo = {
        texto:      limpiarTexto(data.text),
        referencia: formatReferencia(data),
        pk:         data.pk,
      }
      setVerso(nuevo)
      setHistorial(prev => [...prev, nuevo])
      setHistIdx(-1)
      setEstado(SUCCESS)
      setAnimKey(k => k + 1)
    } catch (err) {
      console.error('bolls.life error:', err)
      setEstado(ERROR)
    }
  }, [])

  // Carga al montar
  useEffect(() => { fetchVerso() }, [fetchVerso])

  // Navegar historial de sesión
  const irAtras = () => {
    const base = histIdx === -1 ? historial.length - 1 : histIdx
    const sig  = base - 1
    if (sig < 0) return
    setHistIdx(sig)
    setVerso(historial[sig])
    setAnimKey(k => k + 1)
  }

  const irAdelante = () => {
    if (histIdx === -1) return
    const sig = histIdx + 1
    if (sig >= historial.length) {
      setHistIdx(-1)
      setVerso(historial[historial.length - 1])
    } else {
      setHistIdx(sig)
      setVerso(historial[sig])
    }
    setAnimKey(k => k + 1)
  }

  const puedeAtras    = historial.length > 1 && (histIdx === -1 ? true : histIdx > 0)
  const puedeAdelante = histIdx !== -1

  return (
    <div className="max-w-xl mx-auto px-5 py-16 animate-fade-up">

      {/* ── Cabecera ── */}
      <div className="text-center mb-10">
        <div className="flex justify-center gap-3 text-rose-300 text-xl mb-4 select-none">✦ ✿ ✦</div>
        <h1 className="font-display italic text-4xl md:text-5xl text-rose-800 font-light mb-2">
          Versículo del día
        </h1>
        <p className="font-ui text-xs tracking-widest uppercase text-rose-300">{fechaStr}</p>
      </div>

      {/* ── Tarjeta ── */}
      <div
        key={animKey}
        className="bg-white rounded-3xl border border-rose-100 p-8 shadow-sm shadow-rose-50 mb-6 animate-fade-up min-h-[220px] flex flex-col justify-between"
      >
        <div className="font-display text-8xl text-rose-100 leading-none mb-2 select-none">"</div>

        {/* Cargando */}
        {estado === LOADING && (
          <div className="flex flex-col items-center gap-4 py-6 flex-1 justify-center">
            <div className="flex gap-2">
              {[0,1,2].map(i => (
                <span
                  key={i}
                  className="w-2 h-2 rounded-full bg-rose-300 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
            <p className="font-ui text-xs text-rose-300 tracking-wide">
              Buscando una palabra para ti...
            </p>
          </div>
        )}

        {/* Error */}
        {estado === ERROR && (
          <div className="flex flex-col items-center gap-3 py-6 flex-1 justify-center text-center">
            <span className="text-3xl">🌸</span>
            <p className="font-body italic text-rose-400 text-lg">
              No se pudo cargar el versículo
            </p>
            <p className="font-ui text-xs text-rose-300">Revisa tu conexión a internet</p>
            <button
              onClick={fetchVerso}
              className="mt-2 text-xs font-ui text-rose-400 border border-rose-200 rounded-full px-4 py-1.5 hover:bg-rose-50 transition-colors"
            >
              Intentar de nuevo ↺
            </button>
          </div>
        )}

        {/* Verso */}
        {estado === SUCCESS && verso && (
          <>
            <p className="font-display italic text-2xl md:text-[1.55rem] text-rose-800 leading-relaxed mb-6 flex-1">
              {verso.texto}
            </p>
            <div className="flex items-center justify-between border-t border-rose-100 pt-4">
              <span className="font-ui text-sm text-rose-500 uppercase tracking-wide font-medium">
                {verso.referencia}
              </span>
              <span className="text-rose-200 text-lg">✦</span>
            </div>
          </>
        )}
      </div>

      {/* ── Puntos de historial ── */}
      {historial.length > 1 && (
        <div className="flex justify-center gap-1.5 mb-6">
          {historial.map((_, i) => {
            const activo = histIdx === -1
              ? i === historial.length - 1
              : i === histIdx
            return (
              <span
                key={i}
                className={`inline-block rounded-full transition-all duration-300
                  ${activo ? 'w-4 h-1.5 bg-rose-400' : 'w-1.5 h-1.5 bg-rose-200'}`}
              />
            )
          })}
        </div>
      )}

      {/* ── Controles ── */}
      <div className="flex items-center gap-3">

        {/* ← historial */}
        <button
          onClick={irAtras}
          disabled={!puedeAtras}
          title="Versículo anterior"
          className={`w-11 h-11 rounded-2xl border flex items-center justify-center text-base
                      transition-all duration-200 active:scale-95 font-ui
                      ${puedeAtras
                        ? 'border-rose-200 text-rose-400 hover:bg-rose-50 hover:border-rose-300'
                        : 'border-rose-100 text-rose-200 cursor-not-allowed'}`}
        >
          ←
        </button>

        {/* Nuevo versículo */}
        <button
          onClick={fetchVerso}
          disabled={estado === LOADING}
          className={`flex-1 py-3 rounded-2xl font-ui text-sm font-medium
                      transition-all duration-200 shadow-sm active:scale-95
                      flex items-center justify-center gap-2
                      ${estado === LOADING
                        ? 'bg-rose-300 text-white cursor-not-allowed'
                        : 'bg-rose-500 text-white hover:bg-rose-600 shadow-rose-200'}`}
        >
          {estado === LOADING ? (
            <>
              <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Cargando...
            </>
          ) : (
            '✦ Nuevo versículo'
          )}
        </button>

        {/* → historial */}
        <button
          onClick={irAdelante}
          disabled={!puedeAdelante}
          title="Versículo siguiente"
          className={`w-11 h-11 rounded-2xl border flex items-center justify-center text-base
                      transition-all duration-200 active:scale-95 font-ui
                      ${puedeAdelante
                        ? 'border-rose-200 text-rose-400 hover:bg-rose-50 hover:border-rose-300'
                        : 'border-rose-100 text-rose-200 cursor-not-allowed'}`}
        >
          →
        </button>
      </div>

      {/* Contador de sesión */}
      {historial.length > 0 && (
        <p className="text-center font-ui text-xs text-rose-300 mt-5">
          {historial.length === 1
            ? 'Primer versículo de la sesión ✦'
            : `${historial.length} versículos leídos hoy ✦`}
        </p>
      )}

      <p className="text-center font-ui text-xs text-rose-200 mt-1">
        Cada palabra es de Dios, para ti
      </p>
    </div>
  )
}
