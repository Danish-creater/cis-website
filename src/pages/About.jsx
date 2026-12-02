import PageBanner from '../components/PageBanner';
import Img from '../components/Img';
import { about } from '../data/site';

export default function About() {
  return (
    <>
      <PageBanner title="About Us" />
      <section className="section">
        <div className="container grid-2">
          <div>
            <h2 className="section-title">ABOUT US</h2>
            <p>{about.intro}</p>
            <h3>Our Mission</h3>
            <p>{about.mission}</p>
          </div>
          <Img src={about.images.hero} alt="Students at City International School" />
        </div>
      </section>
      <section className="section bg-soft">
        <div className="container grid-2">
          <Img src={about.images.story} alt="Our story" />
          <div>
            <h2 className="section-title">A Dynamic &amp; Innovative Pedagogy</h2>
            {about.pedagogy.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <h3>Our unique approach is built on powerful foundations</h3>
            <p><strong>The Ipsative Model:</strong> We embrace the ideology to "compete with yourself." This intrinsic motivational process ensures children become confident, self-directed learners. As a result, parents report a greater level of effort and self-study from their children.</p>
            <p><strong>ALfA Pedagogy:</strong> This framework ensures "Accelerating Learning for All" through</p>
            <ul className="ticks">{about.foundations.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2 className="section-title center">The Result: A Broader, Bolder Outcome</h2>
          <p className="center lead">Our philosophy isn't just theory; it delivers tangible results. At CIS, all children thrive.</p>
          <ul className="ticks two-col">{about.results.map((r) => <li key={r}>{r}</li>)}</ul>
          <p className="center lead">The end result is the student we aim to create: a confident, articulate, informed, and caring world citizen.</p>
          <div className="stats">
            <div><strong>30+</strong><span>Years of Excellence</span></div>
            <div><strong>✓</strong><span>Experienced Faculty</span></div>
          </div>
        </div>
      </section>
      <section className="section bg-soft">
        <div className="container">
          <h2 className="section-title center">Our Leadership</h2>
          <div className="team-grid">
            {about.team.map((t) => (
              <figure key={t.name} className="team-card">
                <Img src={t.image} alt={t.name} />
                <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
