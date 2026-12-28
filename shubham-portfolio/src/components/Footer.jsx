import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';

const social = [['GitHub', profile.github, Github], ['LinkedIn', profile.linkedin, Linkedin], ['Email', `mailto:${profile.email}`, Mail]];

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div className="flex gap-3">
          {social.map(([label, href, Icon]) => (
            <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="glass p-3 transition hover:-translate-y-1 hover:text-violet-300"><Icon size={20} /></a>
          ))}
        </div>
      </div>
    </footer>
  );
}
