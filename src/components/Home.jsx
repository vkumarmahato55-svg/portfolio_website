import { useEffect, useState } from 'react'
import { Socials } from './Shared.jsx'
import profilePhoto from '../assets/profile.jpeg'

const phrases = ['Frontend Developer', 'Aspiring Software Engineer']

const css = `
.hx{background:var(--soft);padding:64px 0 72px}
.hx-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:64px;align-items:center}
.hx h1{font-size:clamp(2.6rem,6.5vw,4.6rem);line-height:1.05;letter-spacing:-.03em;margin:8px 0 16px}
.hx-role{font-size:clamp(1.2rem,3vw,1.6rem);font-weight:600;color:var(--red);min-height:2.6rem}
.hx-role i{display:inline-block;width:2px;height:1.3em;background:currentColor;margin-left:3px;vertical-align:middle}
.hx-intro{max-width:500px;color:var(--muted);margin-top:8px}
.hx-photo{position:relative;width:100%;max-width:370px;aspect-ratio:1;justify-self:center;animation:hx-float 5s ease-in-out infinite}
.hx-ring{position:absolute;inset:0;border-radius:50%;background:conic-gradient(var(--red),transparent 40%,var(--red) 60%,transparent 95%,var(--red));animation:hx-spin 8s linear infinite}
.hx-circle{position:absolute;inset:8px;border-radius:50%;overflow:hidden;border:8px solid var(--card);box-shadow:0 24px 48px rgba(17,24,39,.2)}
.hx-circle img{width:100%;height:100%;object-fit:cover;object-position:center 70%;transform:scale(1.4);transform-origin:center 65%;transition:transform .5s}
.hx-photo:hover img{transform:scale(1.5)}
.hx-tag{position:absolute;bottom:8px;left:50%;translate:-50% 0;white-space:nowrap;background:var(--card);border:1px solid var(--line);border-radius:30px;padding:8px 18px;font-size:.85rem;font-weight:600;box-shadow:0 10px 24px rgba(17,24,39,.18)}
@keyframes hx-spin{to{transform:rotate(360deg)}}
@keyframes hx-float{50%{transform:translateY(-12px)}}
@media(max-width:800px){
.hx{padding:40px 0 64px;text-align:center}
.hx-grid{grid-template-columns:1fr;gap:40px}
.hx-photo{order:-1;max-width:280px}
.hx-intro{margin-inline:auto}
.hx .actions,.hx .socials{justify-content:center}
}
@media(prefers-reduced-motion:reduce){.hx-photo,.hx-ring{animation:none}}
`

function useTyping() {
  const [s, set] = useState({ i: 0, n: 0, del: false })
  const word = phrases[s.i]
  useEffect(() => {
    const t = setTimeout(() => set(p => {
      if (!p.del && p.n === word.length) return { ...p, del: true }
      if (p.del && p.n === 0) return { i: (p.i + 1) % phrases.length, n: 0, del: false }
      return { ...p, n: p.n + (p.del ? -1 : 1) }
    }), !s.del && s.n === word.length ? 1600 : s.del ? 40 : 80)
    return () => clearTimeout(t)
  }, [s, word])
  return word.slice(0, s.n)
}

export default function Home() {
  const typed = useTyping()
  return (
    <section id="home" className="hx">
      <style>{css}</style>
      <div className="wrap hx-grid">
        <div>
          <p>Hello, I'm</p>
          <h1>Bishal Kumar Mahato</h1>
          <p className="hx-role" aria-label={phrases.join(', ')}>{typed}<i /></p>
          <p className="hx-intro">I build clean, responsive web interfaces with React, and I'm working towards a career in software engineering.</p>
          <div className="actions">
            <a className="btn" href="#projects">View Projects</a>
            <a className="btn ghost" href="#contact">Contact Me</a>
          </div>
          <Socials />
        </div>
        <div className="hx-photo">
          <div className="hx-ring" />
          <div className="hx-circle">
            <img src={profilePhoto} alt="Bishal Kumar Mahato" />
          </div>
          <span className="hx-tag">BIT student, 5th semester</span>
        </div>
      </div>
    </section>
  )
}
