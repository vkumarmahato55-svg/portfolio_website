import { Moon, Sun } from 'lucide-react'
import useTheme from '../hooks/useTheme.js'
export default function ThemeToggle() {
  const [theme, toggle] = useTheme()
  return <button className="icon-btn" onClick={toggle} aria-label="Toggle dark mode">{theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}</button>
}
