import { useState } from 'react';
import { Send } from 'lucide-react';
import Section from './Section';
import { profile } from '../data/portfolio';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  // No backend needed: this opens the visitor's email app with the message filled in.
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('Your email app should open. Press send there to deliver the message.');
  };
  return (
    <Section id="contact" title="Get in touch">
      <form onSubmit={submit} className="glass grid max-w-2xl gap-4 p-6 sm:grid-cols-2 sm:p-8">
        <label>Name<input className="field mt-2" name="name" autoComplete="name" required value={form.name} onChange={change} /></label>
        <label>Email<input className="field mt-2" type="email" name="email" autoComplete="email" required value={form.email} onChange={change} /></label>
        <label className="sm:col-span-2">Message<textarea className="field mt-2" name="message" rows="5" required value={form.message} onChange={change} /></label>
        <button className="btn-primary sm:justify-self-start" type="submit"><Send size={18} />Send by email</button>
        <p role="status" className="text-sm sm:col-span-2">{status}</p>
      </form>
    </Section>
  );
}
