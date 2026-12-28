import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { links, profile } from '../data/portfolio';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-4">
        <a href="#home" className="font-display text-xl font-extrabold text-white">{profile.name}</a>
        <button className="text-white md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-5 md:flex md:w-auto md:flex-row md:gap-8 md:pt-0`}>
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="text-sm font-semibold transition hover:text-violet-300">{l}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
