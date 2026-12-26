import { Section } from './Shared.jsx'
import financial from '../assets/financialA.jpeg'
import internship from '../assets/internship.jpeg'
import hackathon from '../assets/HackathonPar.jpeg'

const css = `
.journey{list-style:none;margin-top:32px;display:grid;gap:20px}
.journey li{display:grid;grid-template-columns:140px 1fr;gap:24px}
.journey time{color:var(--red);font-weight:800;padding-top:20px}
.entry{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--red);border-radius:12px;padding:12px 22px 20px}
.sub{font-size:1.5rem;margin:56px 0 20px}
.certs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:24px;align-items:stretch}
.cert{background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:hidden}
.cert a{display:block;overflow:hidden}
.cert img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;transition:transform .3s}
.cert a:hover img{transform:scale(1.03)}
.cert>div{padding:18px 22px}
@media(max-width:700px){
.journey li{grid-template-columns:1fr;gap:6px}
.journey time{padding-top:0}
}
`

const timeline = [
  ['2025', 'Started learning web development', 'I began teaching myself web development, starting with HTML, CSS and JavaScript, then moving on to React. I learned through practice, fixing my own mistakes and improving step by step.'],
  ['2025 – 2026', 'Practical projects', 'I put my learning into practice by building a personal portfolio in React with responsive layouts and light and dark modes. I am also working on an AI-based expense tracker to help users manage their spending.'],
  ['19 June 2026', 'Website Developer Intern, Midas Education', 'I started my internship at Midas Education, where I am gaining real-world experience in building and maintaining web pages, improving responsive design and working with a team.'],
]
const certificates = [
  ['Diploma in Financial Accounting', financial, 'Completed a diploma covering accounting principles, record keeping and financial statements.'],
  ['Frontend Internship Certificate', internship, 'Recognises my practical internship experience in frontend web development.'],
  ['Hackathon Participation', hackathon, 'Took part in a hackathon, practising problem solving and building ideas under time pressure.'],
]

export default function Experience() {
  return (
    <Section id="experience" title="Learning journey">
      <style>{css}</style>
      <ol className="journey">
        {timeline.map(([date, title, text]) => (
          <li key={title}>
            <time>{date}</time>
            <div className="entry"><h3>{title}</h3><p>{text}</p></div>
          </li>
        ))}
      </ol>
      <h3 className="sub">Certificates</h3>
      <div className="certs">
        {certificates.map(([title, photo, text]) => (
          <article className="cert" key={title}>
            <a href={photo} target="_blank" rel="noreferrer">
              <img src={photo} alt={`${title} certificate`} />
            </a>
            <div><h4>{title}</h4><p>{text}</p></div>
          </article>
        ))}
      </div>
    </Section>
  )
}
