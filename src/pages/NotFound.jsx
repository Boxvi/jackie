import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-5 py-24 text-center animate-fade-up">
      <div className="text-6xl mb-6 select-none">🌸</div>
      <h1 className="font-display italic text-5xl text-rose-300 font-light mb-4">404</h1>
      <p className="font-body text-xl text-rose-700/60 mb-8">
        Esta página no existe... pero tú sí eres real y especial. ♡
      </p>
      <Link
        to="/"
        className="inline-block bg-rose-500 text-white font-ui text-sm px-6 py-3 rounded-2xl
                   hover:bg-rose-600 transition-colors shadow-sm shadow-rose-200"
      >
        Volver al inicio
      </Link>
    </div>
  )
}
