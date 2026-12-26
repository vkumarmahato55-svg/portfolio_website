import { Code2, Layout, Layers, Wrench, Film } from 'lucide-react'
import { Section } from './Shared.jsx'
import '../styles/skills.css'
// Keep only the skills you really have
const groups = [
  [Layout, 'Frontend', ['HTML', 'CSS', 'Responsive design']],
  [Code2, 'Languages', ['JavaScript','C','C++','Java']],
  [Layers, 'Frameworks and libraries', ['React.js']],
  [Wrench, 'Tools', ['Git', 'GitHub', 'VS Code']],
  [Film, 'Video editing', ['Adobe Premiere Pro']],
]
export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="The tools I use for web development and video editing.">
      <div className="grid">{groups.map(([Icon, name, list]) => (
        <article className="card pad" key={name}><Icon className="red" /><h3>{name}</h3>
          <ul className="chips">{list.map(s => <li key={s}>{s}</li>)}</ul></article>
      ))}</div>
    </Section>
  )
}
