// Pétalos flotando en el fondo — decorativo
const petals = [
  { left: '5%',  color: '#f5b3c6', size: 10, cls: 'petal-1'  },
  { left: '12%', color: '#fce8ee', size: 8,  cls: 'petal-2'  },
  { left: '22%', color: '#ed80a3', size: 12, cls: 'petal-3'  },
  { left: '30%', color: '#f9d4df', size: 9,  cls: 'petal-4'  },
  { left: '40%', color: '#f5b3c6', size: 11, cls: 'petal-5'  },
  { left: '50%', color: '#fce8ee', size: 8,  cls: 'petal-6'  },
  { left: '58%', color: '#ed80a3', size: 13, cls: 'petal-7'  },
  { left: '67%', color: '#f9d4df', size: 9,  cls: 'petal-8'  },
  { left: '75%', color: '#f5b3c6', size: 10, cls: 'petal-9'  },
  { left: '82%', color: '#fce8ee', size: 8,  cls: 'petal-10' },
  { left: '90%', color: '#ed80a3', size: 11, cls: 'petal-11' },
  { left: '96%', color: '#f9d4df', size: 9,  cls: 'petal-12' },
]

export default function PetalsBg() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {petals.map((p, i) => (
        <div
          key={i}
          className={`absolute animate-petal-fall ${p.cls}`}
          style={{
            left:         p.left,
            top:          '-20px',
            width:        `${p.size}px`,
            height:       `${p.size * 0.65}px`,
            background:   p.color,
            borderRadius: '50% 0 50% 0',
            opacity:      0,
            transform:    `rotate(${i * 30}deg)`,
          }}
        />
      ))}
    </div>
  )
}
