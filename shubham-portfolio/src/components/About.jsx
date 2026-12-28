import Section from './Section';

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-8 text-lg leading-relaxed md:grid-cols-2">
        <p>I'm Shubham, a BCA student at IGNOU and a frontend developer. I enjoy turning ideas into interfaces that feel clear and quick on any screen.</p>
        <p>My toolkit is HTML, CSS, JavaScript, React and Tailwind CSS, with Git and GitHub to keep work organised. I care about readable code and thoughtful details.</p>
      </div>
    </Section>
  );
}
