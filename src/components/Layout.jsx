import Navbar from './Navbar'
import PetalsBg from './PetalsBg'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen relative">
      <PetalsBg />
      <Navbar />
      <main className="relative z-10 pt-16 min-h-screen">
        {children}
      </main>
    </div>
  )
}
