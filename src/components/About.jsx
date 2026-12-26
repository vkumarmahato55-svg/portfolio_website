import { Section } from './Shared.jsx'
import '../styles/about.css'
const items = [
  ['Background', 'I am a BIT student in my 5th semester at National College of Management and Technical Science.'],
  ['What I enjoy', 'Turning designs into fast, accessible interfaces and learning how good software is structured.'],
  ['Career goal', 'To grow from frontend development into a well-rounded software engineer.'],
  ['How I learn', 'By building small projects, reading documentation and improving my code with each attempt.'],
]
export default function About() {
  return (
    <Section id="about" title="About me" intro="I'm Bishal, a frontend developer with a strong interest in software engineering.">
      <div className="about-grid">{items.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
    </Section>
  )
}
