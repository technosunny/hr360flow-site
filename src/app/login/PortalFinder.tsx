"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { SITE, portalUrl } from "@/lib/site";

export function PortalFinder() {
  const [slug, setSlug] = useState("");
  const [err, setErr] = useState("");

  function go(e: FormEvent) {
    e.preventDefault();
    const s = slug.trim().toLowerCase().replace(/^https?:\/\//, "").split(".")[0].replace(/[^a-z0-9-]/g, "");
    if (s.length < 3) return setErr("Enter the first part of your branded address, e.g. sharma-diagnostics.");
    window.location.href = portalUrl(s);
  }

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div className="card" style={{ display: "grid", gap: 14 }}>
        <h2 className="h3">Log in with your email</h2>
        <p className="hint" style={{ margin: 0 }}>Works for every company admin and manager.</p>
        <a className="btn btn-ink btn-lg" href={SITE.adminLogin} style={{ width: "100%" }}>Go to the HR360Flow login</a>
      </div>

      <form className="card" onSubmit={go} noValidate>
        <h2 className="h3" style={{ marginBottom: 12 }}>Have a branded address?</h2>
        <div className="field" data-invalid={!!err}>
          <label htmlFor="portal">Your company&apos;s address</label>
          <div className="slug-field">
            <input
              id="portal"
              value={slug}
              onChange={(e) => { setSlug(e.target.value); setErr(""); }}
              placeholder="yourcompany"
              autoCapitalize="none"
              spellCheck={false}
            />
            <span>.{SITE.portalDomain}</span>
          </div>
          {err && <span className="err">{err}</span>}
        </div>
        <button className="btn btn-line" type="submit" style={{ width: "100%", marginTop: 14 }}>Open my branded portal</button>
      </form>

      <p className="hint" style={{ margin: 0 }}>
        Don&apos;t have an account yet? <Link href="/signup">Start a free trial</Link>. Trouble logging in?{" "}
        <a href={`mailto:${SITE.email}`}>Email us</a>.
      </p>
    </div>
  );
}
