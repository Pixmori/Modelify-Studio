const modules = [
  {
    number: "01",
    title: "Generation Studio",
    description: "Upload a garment image, choose a model direction, and prepare an image generation.",
    status: "In development",
  },
  {
    number: "02",
    title: "Provider connections",
    description: "Connect supported image-generation providers using server-side credentials.",
    status: "Planned",
  },
  {
    number: "03",
    title: "Workspace",
    description: "Keep source images, generated outputs, and generation history organized.",
    status: "Planned",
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
        <span className="topbar-label">OPEN SOURCE · SELF-HOSTED</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="status-dot" /> EARLY DEVELOPMENT</div>
        <h1>Fashion imagery,<br /><span>made with AI.</span></h1>
        <p className="intro">
          An open-source studio for creating fashion-model photography from garment images.
          Bring your own AI provider, run it on your infrastructure, and keep control of
          your creative workflow.
        </p>
        <div className="hero-actions">
          <a className="primary-link" href="https://github.com/pixmori/Modelify-Studio">
            Explore on GitHub <span aria-hidden="true">↗</span>
          </a>
          <a className="secondary-link" href="https://github.com/pixmori/Modelify-Studio/blob/main/docs/ROADMAP.md">
            View roadmap
          </a>
        </div>
        <div className="hero-note">
          <span>INDEPENDENT BY DESIGN</span>
          <span>No Modelify.fit account required</span>
        </div>
      </section>

      <section className="modules" aria-labelledby="modules-title">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE WORKSPACE</div>
            <h2 id="modules-title">A focused foundation.</h2>
          </div>
          <p>Built in public, one reliable workflow at a time.</p>
        </div>
        <div className="module-grid">
          {modules.map((module) => (
            <article className="module-card" key={module.number}>
              <div className="module-meta">
                <span>{module.number}</span>
                <span className="module-status">{module.status}</span>
              </div>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>MODELIFY STUDIO · APACHE-2.0</span>
        <span>Built for independent creators and developers.</span>
      </footer>
    </main>
  );
}
