import { Download } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-violet-600/30 blur-3xl" />
      <div aria-hidden="true" className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-blue-600/25 blur-3xl" />
      <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-16 pt-28 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="bg-gradient-to-br from-white via-blue-200 to-violet-400 bg-clip-text font-display text-6xl font-extrabold leading-[0.95] text-transparent sm:text-8xl">{profile.name}</h1>
          <p className="mt-6 text-xl font-bold text-white">{profile.role}</p>
          <p className="mt-3 max-w-lg text-lg">I build responsive, accessible web interfaces with React and Tailwind CSS.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary">View projects</a>
            <a href="/resume.pdf" download="Shubham-Rawat-Resume.pdf" className="btn-ghost"><Download size={18} />Download resume</a>
          </div>
        </div>
        <div aria-hidden="true" className="glass float overflow-hidden font-mono text-sm">
          <div className="flex gap-2 border-b border-white/10 p-4">
            {['bg-rose-400', 'bg-amber-300', 'bg-emerald-400'].map((c) => <span key={c} className={`h-3 w-3 rounded-full ${c}`} />)}
          </div>
          <pre className="overflow-x-auto p-6 leading-8 text-blue-200">{`const developer = {
  name: "Shubham",
  studies: "BCA, IGNOU",
  builds: ["React", "Tailwind"],
  curious: true,
};`}</pre>
        </div>
      </div>
    </section>
  );
}
