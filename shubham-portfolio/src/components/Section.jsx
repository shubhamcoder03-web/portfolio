import { useEffect, useRef, useState } from 'react';

export default function Section({ id, title, children }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { threshold: 0.1 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <div ref={ref} className={`reveal ${show ? 'show' : ''}`}>
        <h2 className="mb-10 font-display text-3xl font-extrabold text-white sm:text-5xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}
