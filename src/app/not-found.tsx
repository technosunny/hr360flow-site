import Link from "next/link";

export default function NotFound() {
  return (
    <section className="form-page">
      <div className="wrap" style={{ maxWidth: 640 }}>
        <span className="label">Error 404</span>
        <h1 className="display h2" style={{ margin: "12px 0" }}>This page isn&apos;t on the register.</h1>
        <p className="lede">The link may be old, or the address mistyped.</p>
        <div className="hero-ctas" style={{ marginTop: 24 }}>
          <Link href="/" className="btn btn-ink">Go to the home page</Link>
          <Link href="/login" className="btn btn-ghost">Looking for your portal? →</Link>
        </div>
      </div>
    </section>
  );
}
