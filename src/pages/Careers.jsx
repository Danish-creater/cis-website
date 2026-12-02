import { useState } from 'react';
import PageBanner from '../components/PageBanner';
import Img from '../components/Img';
import { careers, contact } from '../data/site';

export default function Careers() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: '', message: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // Opens the visitor's email app with the details filled in (no backend or database needed).
  function submit(e) {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nRole: ${form.role}\n\n${form.message}`;
    window.location.href = `mailto:${contact.careersEmail}?subject=${encodeURIComponent(`Job application – ${form.role || 'General'}`)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <PageBanner title="Career" />
      <section className="section">
        <div className="container grid-2">
          <div>
            {careers.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <Img src={careers.image} alt="Careers at CIS" />
          </div>
          <form className="card-form" onSubmit={submit}>
            <h3>Share your details</h3>
            <label>Full name<input required value={form.name} onChange={set('name')} /></label>
            <label>Email<input type="email" required value={form.email} onChange={set('email')} /></label>
            <label>Phone<input type="tel" pattern="[0-9+ ]{10,15}" value={form.phone} onChange={set('phone')} /></label>
            <label>Role you're interested in<input value={form.role} onChange={set('role')} placeholder="e.g. Primary Teacher" /></label>
            <label>Message<textarea rows="4" value={form.message} onChange={set('message')} /></label>
            <button className="btn btn-primary" type="submit">SUBMIT</button>
            <small className="muted">Or send your resume to <a href={`mailto:${contact.careersEmail}`}>{contact.careersEmail}</a>. Please attach your resume in the email that opens.</small>
          </form>
        </div>
      </section>
    </>
  );
}
