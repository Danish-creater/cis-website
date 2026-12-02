import PageBanner from '../components/PageBanner';
import Img from '../components/Img';
import { results } from '../data/site';

function Group({ title, cls, list }) {
  return (
    <>
      <h2 className="section-title center">{title}</h2>
      <div className="topper-grid four">
        {list.map((t) => (
          <figure key={t.name} className="topper-card">
            <Img src={t.image} alt={t.name} />
            <figcaption><strong>{t.name}</strong><span>{cls}</span><em>{t.score}</em></figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

export default function Results() {
  return (
    <>
      <PageBanner title="Results" />
      <section className="section toppers">
        <div className="container">
          <p className="eyebrow center">CBSE BOARD TOPPERS</p>
          <Group title="Class 10th" cls="Class 10" list={results.class10} />
          <Group title="Class 12th" cls="Class 12" list={results.class12} />
        </div>
      </section>
    </>
  );
}
