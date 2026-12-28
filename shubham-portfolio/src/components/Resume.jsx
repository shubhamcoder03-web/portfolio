import { Download, GraduationCap } from 'lucide-react';
import Section from './Section';
import { education } from '../data/portfolio';

export default function Resume() {
  return (
    <Section id="resume" title="Education and resume">
      <ol className="mb-10 ml-4 border-l border-violet-400/40">
        {education.map((e) => (
          <li key={e.title} className="relative pl-10">
            <span className="absolute -left-5 grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-white"><GraduationCap size={20} /></span>
            <div className="glass mb-6 p-6"><h3 className="text-xl font-bold text-white">{e.title}</h3><p className="text-violet-300">{e.place}</p><p className="mt-2">{e.note}</p></div>
          </li>
        ))}
      </ol>
      <a href="/resume.pdf" download="Shubham-Rawat-Resume.pdf" className="btn-primary"><Download size={18} />Download resume</a>
    </Section>
  );
}
