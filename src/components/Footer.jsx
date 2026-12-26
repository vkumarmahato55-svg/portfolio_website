import { ArrowUp } from 'lucide-react'
import { Socials, me } from './Shared.jsx'
export default function Footer() {
  return (
    <footer><div className="wrap foot">
      <Socials />
      <p>© {new Date().getFullYear()} {me.name}</p>
      <a href="#home" className="icon-btn" aria-label="Back to top"><ArrowUp size={18} /></a>
    </div></footer>
  )
}
