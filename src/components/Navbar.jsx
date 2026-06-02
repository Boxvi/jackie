import { useState, useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/',          label: 'Inicio',          icon: '🏡' },
  { to: '/carta',     label: 'Carta para ti',   icon: '💌' },
  { to: '/cumple',    label: 'Carta de cumple', icon: '🎂' },
  { to: '/fotos',     label: 'Fotos',  icon: '📷' },
  { to: '/versiculo', label: 'Versículo diario',icon: '✦'  },
  { to: '/juegos',    label: 'Minijuegos',      icon: '🎮' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const menuRef = useRef(null)

  // Cierra al cambiar de ruta
  useEffect(() => { setOpen(false) }, [pathname])

  // Cierra al hacer clic fuera
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Bloquea scroll cuando el menú está abierto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      {/* ─── BARRA SUPERIOR ─── */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-5 md:px-8"
              style={{ background: 'rgba(253,248,242,0.88)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(240,160,176,0.18)' }}>

        {/* Logo / título */}
        <NavLink to="/" className="flex items-center gap-2 group">
          <span className="text-xl animate-heartbeat inline-block text-rose-500">♡</span>
          <span className="font-display italic text-xl text-rose-700 group-hover:text-rose-500 transition-colors">
            Para Jackie
          </span>
        </NavLink>

        {/* Botón hamburguesa */}
        <button
          onClick={() => setOpen(v => !v)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          className="relative w-10 h-10 flex flex-col items-center justify-center gap-[5px] rounded-full
                     hover:bg-blush-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
        >
          <span className={`block w-5 h-[1.5px] bg-rose-600 transition-all duration-300 origin-center
                            ${open ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
          <span className={`block w-5 h-[1.5px] bg-rose-600 transition-all duration-300
                            ${open ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block w-5 h-[1.5px] bg-rose-600 transition-all duration-300 origin-center
                            ${open ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
        </button>
      </header>

      {/* ─── OVERLAY ─── */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-rose-950/20 backdrop-blur-[2px] animate-fade-in"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ─── DRAWER MENÚ ─── */}
      <nav
        ref={menuRef}
        aria-label="Menú principal"
        className={`fixed top-0 left-0 h-full w-72 z-50 flex flex-col pt-20 pb-10 px-6
                    shadow-2xl transition-transform duration-300 ease-[cubic-bezier(.4,0,.2,1)]
                    ${open ? 'translate-x-0' : '-translate-x-full'}`}
        style={{ background: 'linear-gradient(160deg, #fff8fc 0%, #fdf0f4 60%, #fff2eb 100%)' }}
      >
        {/* Decoración floral arriba */}
        <div className="absolute top-4 left-0 right-0 flex justify-center gap-3 opacity-40 pointer-events-none select-none text-rose-300 text-lg">
          ✿ ❀ ✦ ❀ ✿
        </div>

        <p className="font-display italic text-rose-400 text-sm mb-6 text-center tracking-wider">
          ¿A dónde vamos hoy?
        </p>

        <ul className="flex flex-col gap-1 flex-1">
          {navItems.map(({ to, label, icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 font-body text-[1.05rem]
                   ${isActive
                     ? 'bg-rose-500 text-white shadow-md shadow-rose-200 font-medium'
                     : 'text-rose-900 hover:bg-blush-100 hover:text-rose-600'
                   }`
                }
              >
                <span className="text-base w-6 text-center">{icon}</span>
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Pie del menú */}
        <div className="border-t border-rose-100 pt-4 mt-2 text-center">
          <p className="font-ui text-xs text-rose-300 tracking-wide">
            jackie.boxvisoft.com
          </p>
          <p className="font-ui text-xs text-rose-200 mt-1">
            Hecho con ♡
          </p>
        </div>

        {/* Decoración floral abajo */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-30 pointer-events-none select-none text-rose-300 text-sm">
          🌸 🌷 🌸
        </div>
      </nav>
    </>
  )
}
