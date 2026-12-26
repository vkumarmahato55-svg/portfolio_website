import { Section } from './Shared.jsx'
import quiz from '../assets/quizFirst.jpeg'
import '../styles/achievements.css'

const css = `
.ach{width:calc((100% - 48px) / 3);margin-top:32px}
.ach img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}
.ach .pad{padding:18px 22px}
@media(max-width:964px){
.ach{width:calc((100% - 24px) / 2)}
}
@media(max-width:700px){
.ach{width:100%}
.ach img{aspect-ratio:auto;height:auto}
}
`

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <style>{css}</style>
      <article className="card award ach">
        <a href={quiz} target="_blank" rel="noreferrer">
          <img src={quiz} alt="First position in quiz certificate" />
        </a>
        <div className="pad">
          <h3>First Position in Quiz</h3>
          <p>Secured first position in a quiz competition, showing my knowledge and quick thinking.</p>
        </div>
      </article>
    </Section>
  )
}