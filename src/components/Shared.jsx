import { Github, Linkedin, Mail, Twitter } from 'lucide-react'
// Edit your details here
export const me = {
  name: 'Bishal Kumar Mahato',
  email: 'vkumarmahato55@gmail.com',
  github: 'https://github.com/vkumarmahato55-svg',
  linkedin: 'https://www.linkedin.com/in/vishal-kumar-mahato-029130354',
  twitter: 'https://x.com/Vishal_Mahato1',
}
export const links = ['Home','About','Skills','Projects','Experience','Achievements','Contact']
export const asset = path => import.meta.env.BASE_URL + path
export function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="section">
      <div className="wrap"><h2>{title}</h2>{intro && <p className="intro">{intro}</p>}{children}</div>
    </section>
  )
}
export function Socials() {
  return (
    <div className="socials">
      <a href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
      <a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
      <a href={me.twitter} target="_blank" rel="noreferrer" aria-label="Twitter"><Twitter size={18} /></a>
      <a href={`mailto:${me.email}`} aria-label="Email"><Mail size={18} /></a>
    </div>
  )
}
