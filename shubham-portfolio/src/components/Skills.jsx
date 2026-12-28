import { Code2, Palette, Braces, Atom, Wind, GitBranch } from 'lucide-react';
import Section from './Section';

const skills = [
  ['HTML', 'Semantic, accessible markup', Code2],
  ['CSS', 'Layouts and animation', Palette],
  ['JavaScript', 'Interactive behaviour', Braces],
  ['React.js', 'Reusable components', Atom],
  ['Tailwind CSS', 'Responsive styling', Wind],
  ['Git and GitHub', 'Version control', GitBranch],
];

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(([name, text, Icon]) => (
          <li key={name} className="glass group flex items-center gap-4 p-5 transition hover:-translate-y-1 hover:border-violet-400/60">
            <Icon className="text-violet-300 transition duration-300 group-hover:rotate-12 group-hover:scale-125" size={32} />
            <div><h3 className="font-bold text-white">{name}</h3><p className="text-sm">{text}</p></div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
