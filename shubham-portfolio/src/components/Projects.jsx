import { Github } from 'lucide-react';
import Section from './Section';
import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="glass group flex flex-col overflow-hidden transition hover:-translate-y-2 hover:shadow-violet-600/30">
            <div className="overflow-hidden"><img src={p.image} alt={`${p.title} preview`} loading="lazy" className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105" /></div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl font-extrabold text-white">{p.title}</h3>
              <p className="my-3">{p.text}</p>
              <ul className="mb-5 flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className="rounded-full bg-blue-500/15 px-3 py-1 text-xs text-blue-200">{t}</li>)}</ul>
              <a href={p.repo} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-2 font-bold text-white hover:text-violet-300"><Github size={18} />View on GitHub</a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
