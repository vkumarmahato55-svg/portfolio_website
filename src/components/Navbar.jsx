import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle.jsx'
import { links } from './Shared.jsx'
import profilePhoto from '../assets/profile.jpeg'
import '../styles/navbar.css'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('section[id]').forEach(s => io.observe(s))
    return () => io.disconnect()
  }, [])
  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 'auto' }}>
          <span style={{ width: 46, height: 46, flex: 'none', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--red)' }}>
            <img src={profilePhoto} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 70%', transform: 'scale(1.8)', transformOrigin: 'center 65%' }} />
          </span>
          <strong style={{ fontSize: '1.2rem', fontWeight: 800 }}>Bishal</strong>
        </a>
        <nav className={open ? 'open' : ''}>
          {links.map(l => <a key={l} href={`#${l.toLowerCase()}`} className={active === l.toLowerCase() ? 'active' : ''} onClick={() => setOpen(false)}>{l}</a>)}
        </nav>
        <ThemeToggle />
        <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X size={18} /> : <Menu size={18} />}</button>
      </div>
    </header>
  )
}