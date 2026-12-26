import { Github, ExternalLink } from 'lucide-react'
import { Section, asset, me } from './Shared.jsx'
import myVideo from '../assets/video.mp4'
import '../styles/projects.css'
const projects = [
  {
    category: 'Video editing',
    title: 'Wonderful World',
    text: 'A video project edited by me.',
    tech: ['Adobe Premiere Pro'],
    video: myVideo,
  },
  {
    category: 'Web app',
    title: 'AI Based Expense Tracker',
    text: 'An app for tracking expenses with the help of AI.',
    tech: ['Add your tech here'],
    image: 'assets/project2.jpg',
    repo: me.github,
    demo: '#projects',
  },
]
export default function Projects() {
  return (
    <Section id="projects" title="Featured projects" intro="My video editing and development work.">
      <div className="grid two">{projects.map(p => (
        <article className="card project" key={p.title}>
          {p.video
            ? <video src={p.video} controls preload="metadata" playsInline style={{ display: 'block', width: '100%', aspectRatio: '16 / 9', background: '#000' }} />
            : <img src={asset(p.image)} alt={`${p.title} preview`} loading="lazy" />}
          <div className="pad">
            <small className="red">{p.category}</small>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <ul className="chips">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
            {p.repo && (
              <div className="actions">
                <a href={p.repo}><Github size={16} /> Code</a>
                <a href={p.demo}><ExternalLink size={16} /> Live demo</a>
              </div>
            )}
          </div>
        </article>
      ))}</div>
    </Section>
  )
}