import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell" style={{ paddingTop: "18vh" }}>
      <div className="eyebrow">404 · NOT FOUND</div>
      <h1 style={{ fontSize: "clamp(48px, 8vw, 76px)" }}>This page is<br /><span>not in the studio.</span></h1>
      <p className="intro">The page may have moved, or the address may be incorrect.</p>
      <Link className="primary-link" href="/">Return to home <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
