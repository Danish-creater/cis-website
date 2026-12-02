import PageBanner from '../components/PageBanner';
import { contact } from '../data/site';

export default function Admission() {
  return (
    <>
      <PageBanner title="Admission" />
      <section className="section">
        <div className="container narrow center">
          <h2 className="section-title center">Apply Online for Registration 2026‑2027</h2>
          <p className="lead">Admissions for the academic year 2026–2027 are now open. Fill out the online admission form to secure your child’s place at our institution. Our user-friendly application process ensures a smooth experience for parents and students. Apply today to take the first step toward a brighter and successful future.</p>
          <div className="hero-actions center-row">
            <a className="btn btn-primary" href={contact.admitUrl} target="_blank" rel="noopener noreferrer">APPLY NOW</a>
            <a className="btn btn-outline" href={`tel:${contact.tel}`}>📞 {contact.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
