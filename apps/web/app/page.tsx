const repositoryUrl = "https://github.com/Pixmori/Modelify-Studio";
const modelifyUrl = "https://modelify.fit/?utm_source=github&utm_medium=opensource&utm_campaign=modelify_studio&utm_content=pages_home";

const resources = [
  {
    number: "01",
    title: "Prompt library",
    description: "Reusable prompts for on-model catalog photos, lifestyle shots, garment details, and ghost mannequin references.",
    status: "Available",
    links: [{ href: `${repositoryUrl}/tree/main/prompts`, label: "Browse prompts" }],
  },
  {
    number: "02",
    title: "Guides and examples",
    description: "Explore the resource index for fashion photography workflows and guidance on evaluating generated images.",
    status: "Resource index",
    links: [{ href: `${repositoryUrl}/blob/main/docs/wiki/Home.md`, label: "View the resource index" }],
  },
  {
    number: "03",
    title: "Garment QA tools",
    description: "Compare garment references with generated images, check input files locally, and prepare fashion prompts.",
    status: "Available",
    links: [
      { href: "https://pixmori.github.io/Modelify-Studio/inspector.html", label: "Open the Fidelity Inspector" },
      { href: `${repositoryUrl}/blob/main/tools/garment-check/README.md#cli-usage`, label: "Use the garment-check CLI" },
      { href: `${repositoryUrl}/blob/main/docs/FASHION_MCP.md#local-setup`, label: "Set up the Fashion MCP Toolkit" },
    ],
  },
];

export default function Home() {
  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Modelify Studio home">
          <img className="brand-mark" src="/icon.webp" alt="" width="34" height="34" />
          <span>MODELIFY <span className="brand-light">STUDIO</span></span>
        </a>
        <span className="topbar-label">OPEN-SOURCE RESOURCES</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="status-dot" /> MODELIFY STUDIO</div>
        <h1>AI fashion photography<br /><span>resources.</span></h1>
        <p className="intro">
          Explore open-source prompts, guides, and examples for creating better fashion and
          e-commerce visuals. Studio is a resource hub. Modelify is the hosted product for
          turning garment photos into on-model images.
        </p>
        <div className="hero-actions">
          <a className="primary-link" href={`${repositoryUrl}/tree/main/prompts`}>
            Explore the prompt library <span aria-hidden="true">↗</span>
          </a>
          <a className="secondary-link" href={modelifyUrl}>
            Try Modelify <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-note">
          <span>APACHE-2.0</span>
          <span>No account needed to browse the resources</span>
        </div>
      </section>

      <section className="modules" aria-labelledby="modules-title">
        <div className="section-heading">
          <div>
            <div className="eyebrow">RESOURCE HUB</div>
            <h2 id="modules-title">Find a starting point.</h2>
          </div>
        </div>
        <div className="module-grid">
          {resources.map((resource) => (
            <article className="module-card" key={resource.number}>
              <div className="module-meta">
                <span>{resource.number}</span>
                <span className="module-status">{resource.status}</span>
              </div>
              <h3>{resource.title}</h3>
              <p>{resource.description}</p>
              {resource.links.map(({ href, label }) => (
                <p key={href}><a href={href}>{label} <span aria-hidden="true">↗</span></a></p>
              ))}
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>MODELIFY STUDIO · APACHE-2.0</span>
        <a href={repositoryUrl}>Source on GitHub</a>
      </footer>
    </main>
  );
}
