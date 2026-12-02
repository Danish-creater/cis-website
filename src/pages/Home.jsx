import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import Img from '../components/Img';
import YouTube from '../components/YouTube';
import {
  summerCamp, director, pathAlfa, achievements, grades, features, comparison,
  homeToppers, book, campusVideos, contact, icons,
} from '../data/site';

// Two-colour heading like the original site: the <R> part is red, the rest blue.
const R = ({ children }) => <span className="r">{children}</span>;

export function PathAlfaSection() {
  return (
    <section className="section bg-grey path-section">
      <div className="container">
        <h2 className="section-title center"><R>PATH</R> <em className="x">x</em> AL<span className="lc">f</span>A</h2>
        <div className="grid-2">
          <div>
            <div className="acronyms">
              <div>
                <h3 className="acr-path">PATH :</h3>
                <p><b>P</b>urposeful.<br /><b>A</b>ctive<br /><b>T</b>ransformative<br /><b>H</b>olistic Education</p>
              </div>
              <div>
                <h3 className="acr-alfa">AL<span className="lc">f</span>A :</h3>
                <p><b>A</b>ccelerating<br /><b>L</b>earning <b>f</b>or <b>A</b>ll</p>
              </div>
            </div>
            <Img src={pathAlfa.logo} alt="ALfA logo" className="alfa-logo" width="368" height="98" />
            <p>{pathAlfa.intro}</p>
            <blockquote className="quote">
              {pathAlfa.quote.map((q) => <p key={q.slice(0, 20)}>{q}</p>)}
              <footer><strong>{pathAlfa.quoteBy}</strong><br /><small>{pathAlfa.quoteRole}</small></footer>
            </blockquote>
            <Link to="/path" className="btn btn-primary">EXPLORE NOW</Link>
          </div>
          <YouTube id={pathAlfa.video} title="PATH x ALfA" />
        </div>
      </div>
    </section>
  );
}

export function ComparisonTable() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title center">A COMPARE &amp; <R>CONTRAST</R></h2>
        <p className="center lead">ALfA is a structured pedagogy, with modules custom-designed to facilitate paired and activity-based learning.</p>
        <div className="table-wrap">
          <table className="compare">
            <thead><tr><th /><th>CIS</th><th>Standard Textbooks</th></tr></thead>
            <tbody>
              {comparison.map(([row, cis, std]) => (
                <tr key={row}>
                  <th scope="row">{row}</th>
                  <td><strong>{cis[0]}</strong><br />{cis[1]}</td>
                  <td><strong>{std[0]}</strong><br />{std[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* Summer camp */}
      <section className="section">
        <div className="container grid-2 camp">
          <div>
            <h2 className="section-title"><R>CIS SUMMER</R> CAMP 2026</h2>
            {summerCamp.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            {summerCamp.highlight.map((p) => <p key={p} className="highlight">{p}</p>)}
            <p>{summerCamp.cta}</p>
            <a href={`tel:${contact.tel}`} className="btn btn-red">📞 CALL NOW</a>
          </div>
          <a href="https://www.instagram.com/reels/DXeO5F3k94f/" target="_blank" rel="noopener noreferrer" className="camp-poster" aria-label="Watch the Summer Camp reel on Instagram">
            <Img src={summerCamp.image} alt="CIS Summer Camp 2026 poster" width="640" height="1136" />
            <Img src={icons.instagram} alt="" className="insta-icon" width="30" height="30" />
          </a>
        </div>
      </section>

      {/* Director's message */}
      <section className="section">
        <div className="container">
          <h2 className="section-title center"><R>DIRECTOR'S</R> MESSAGE</h2>
          <div className="grid-2 director">
            <figure>
              <Img src={director.image} alt={director.name} width="700" height="819" />
            </figure>
            <div>
              {director.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="signature">
                <strong>{director.name}</strong>
                {director.roles.map((r) => <span key={r}>{r}</span>)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <PathAlfaSection />

      {/* Accelerating learning */}
      <section className="section">
        <div className="container">
          <h2 className="section-title center">ACCELERATING LEARNING, <R>IGNITING FUTURES</R></h2>
          <p>CIS fosters a comprehensive and progressive learning environment, equipping students with the essential skills they need to succeed in the 21st century. This includes fostering collaboration, communication, creativity, critical thinking, character, and citizenship.</p>
          <ul className="pointer-list">
            {achievements.map((a) => <li key={a}>{a}</li>)}
          </ul>
          <div className="grades">
            {grades.map((g) => (
              <a key={g.label} href={g.href} target="_blank" rel="noopener noreferrer" className="grade-card">
                <Img src={g.image} alt={g.label} width="600" height="600" />
                <span>{g.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Holistic */}
      <section className="section">
        <div className="container">
          <h2 className="section-title center">A <R>HOLISTIC</R> EDUCATION</h2>
          <div className="grid-2">
            <p>ALfA seamlessly integrates the skills and traits of a twenty-first century learner. These 8Cs cannot be taught from a textbook, but rather acquired while working with each other in the everyday context of a classroom. The paired setting creates a safe environment in which learners feel free to share and express.</p>
            <Img src="images/chart-01.jpg" alt="The 8Cs of a 21st century learner" width="1200" height="697" />
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="section pt-0">
        <div className="container cards-3">
          {features.map((f) => (
            <article key={f.title} className="feature-card">
              <Img src={f.image} alt="" width="96" height="96" className="feature-icon" />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <a href={f.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline">EXPLORE NOW</a>
            </article>
          ))}
        </div>
      </section>

      <ComparisonTable />

      {/* Toppers */}
      <section className="section toppers">
        <div className="container">
          <h2 className="section-title center">CBSE <R>BOARD TOPPERS</R></h2>
          <div className="topper-grid">
            {homeToppers.map((t) => (
              <figure key={t.name} className="topper-card">
                {t.tag && <span className="badge">{t.tag}</span>}
                <span className="score-badge">
                  <Img src={icons.scoreBadge} alt="" width="64" height="64" />
                  <b>{t.score}</b>
                </span>
                <Img src={t.image} alt={t.name} width="800" height="1200" />
                <figcaption><strong>{t.name}</strong><span>{t.cls}</span></figcaption>
              </figure>
            ))}
          </div>
          <div className="center"><Link to="/results" className="btn btn-primary">EXPLORE MORE</Link></div>
        </div>
      </section>

      {/* Book */}
      <section className="book-split">
        <div className="container grid-2 book">
          <Img src={book.image} alt="Accelerating Learning for All book cover" width="700" height="828" />
          <div className="book-text">
            <p className="eyebrow">{book.published}</p>
            <h2>A GROUNDBREAKING PEDAGOGY</h2>
            <p className="book-sub">ACCELERATING LEARNING FOR ALL</p>
            <p>{book.text}</p>
            <blockquote className="quote">
              <p>{book.quote}</p>
              <footer><strong>{book.quoteBy}</strong><br /><small>{book.quoteRole}</small></footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Campus videos */}
      <section className="section">
        <div className="container">
          <h2 className="section-title center">TAKE A <R>SNEAK PEEK</R> INSIDE OUR SCHOOLS</h2>
          <div className="cards-3">
            {campusVideos.map((v) => (
              <div key={v.id} className="video-card">
                <YouTube id={v.id} title={`${v.label} campus`} thumb={v.thumb} />
                <h3>{v.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
