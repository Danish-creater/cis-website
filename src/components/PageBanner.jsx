// Page heading banner. The page's <title> and meta tags come from src/data/seo.js.
export default function PageBanner({ title }) {
  return (
    <section className="page-banner">
      <div className="container"><h1>{title}</h1></div>
    </section>
  );
}
