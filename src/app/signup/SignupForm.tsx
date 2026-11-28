"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Cycle, MIN_SEATS, PLANS, PlanId, TRIAL_DAYS, inr, perEmployee, total } from "@/lib/plans";
import { SITE } from "@/lib/site";

type SlugState = { state: "idle" | "checking" | "ok" | "taken" | "error"; reason?: string };
type Done = { org_slug: string; portal_url: string; trial_ends_at: string; admin_email: string };
type Started = {
  intent_id: string;
  subscription_id: string;
  razorpay_key_id: string;
  prefill: { name: string; email: string; contact: string };
};

declare global {
  interface Window {
    Razorpay?: new (opts: Record<string, unknown>) => { open: () => void; on: (e: string, cb: (r: unknown) => void) => void };
  }
}

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);

const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/;

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const r = await fetch(`${SITE.apiUrl}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
  });
  const body = await r.json().catch(() => ({}));
  if (!r.ok || body.success === false) {
    const msg = body?.message || body?.error || `Request failed (${r.status})`;
    throw new Error(msg);
  }
  return body.data as T;
}

function loadRazorpay(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Couldn't load the Razorpay payment window. Check your connection and try again."));
    document.body.appendChild(s);
  });
}

export function SignupForm() {
  const [plan, setPlan] = useState<PlanId>("growth");
  const [cycle, setCycle] = useState<Cycle>("monthly");
  const [seats, setSeats] = useState(25);

  const [company, setCompany] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [slugState, setSlugState] = useState<SlugState>({ state: "idle" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [started, setStarted] = useState<Started | null>(null);
  const [done, setDone] = useState<Done | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  // Pre-select from the pricing page: /signup?plan=growth&cycle=annual&seats=40
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get("plan");
    if (p && PLANS.some((x) => x.id === p)) setPlan(p as PlanId);
    const c = q.get("cycle");
    if (c === "monthly" || c === "annual") setCycle(c);
    const n = Number(q.get("seats"));
    if (n >= MIN_SEATS) setSeats(Math.min(Math.round(n), 5000));
  }, []);

  useEffect(() => {
    if (!slugTouched) setSlug(slugify(company));
  }, [company, slugTouched]);

  // Live availability check, debounced
  useEffect(() => {
    if (!slug) { setSlugState({ state: "idle" }); return; }
    if (!SLUG_RE.test(slug)) { setSlugState({ state: "taken", reason: "Use 3–40 lowercase letters, numbers or hyphens." }); return; }
    setSlugState({ state: "checking" });
    const t = setTimeout(async () => {
      try {
        const r = await api<{ available: boolean; reason?: string }>(`/api/public/signup/slug-available?slug=${encodeURIComponent(slug)}`);
        setSlugState(r.available ? { state: "ok" } : { state: "taken", reason: r.reason || "That address is taken. Try another." });
      } catch {
        setSlugState({ state: "error" });
      }
    }, 450);
    return () => clearTimeout(t);
  }, [slug]);

  const selected = PLANS.find((p) => p.id === plan)!;
  const trialEnds = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + TRIAL_DAYS);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  }, []);

  const errs = {
    company: company.trim().length < 2 ? "Enter your company's name." : "",
    slug: slugState.state === "taken" ? slugState.reason || "That address is taken." : !slug ? "Choose a company ID." : "",
    name: name.trim().length < 2 ? "Enter your full name." : "",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter an email address you can log in with.",
    phone: /^[6-9]\d{9}$/.test(phone.replace(/\D/g, "").slice(-10)) ? "" : "Enter a 10-digit Indian mobile number.",
    password: password.length >= 8 ? "" : "Use at least 8 characters.",
    agree: agree ? "" : "Please accept the terms to continue.",
  };
  const valid = Object.values(errs).every((e) => !e) && slugState.state !== "checking";

  function openCheckout(s: Started) {
    const rzp = new window.Razorpay!({
      key: s.razorpay_key_id,
      subscription_id: s.subscription_id,
      name: "HR360Flow",
      description: `${selected.name} · ${seats} employees · ${cycle === "monthly" ? "monthly" : "yearly"} · ${TRIAL_DAYS}-day trial`,
      prefill: s.prefill,
      notes: { slug },
      theme: { color: "#1b2d74" },
      handler: async (resp: { razorpay_payment_id: string; razorpay_subscription_id: string; razorpay_signature: string }) => {
        setBusy(true);
        setError(null);
        try {
          const d = await api<Done>("/api/public/signup/verify", {
            method: "POST",
            body: JSON.stringify({ intent_id: s.intent_id, ...resp }),
          });
          setDone(d);
          topRef.current?.scrollIntoView({ behavior: "smooth" });
        } catch (e) {
          setError(
            `Your AutoPay was set up, but we couldn't finish creating your portal (${(e as Error).message}). ` +
              `Don't pay again. Your portal will appear within a few minutes; if it doesn't, write to ${SITE.email}.`
          );
        } finally {
          setBusy(false);
        }
      },
      modal: {
        ondismiss: () => {
          setBusy(false);
          setError("The payment window was closed before AutoPay was set up. Nothing was charged. Select Continue to try again.");
        },
      },
    });
    rzp.on("payment.failed", (r: unknown) => {
      const desc = (r as { error?: { description?: string } })?.error?.description;
      setError(`AutoPay couldn't be set up${desc ? `: ${desc}` : ""}. Try another card or UPI app.`);
    });
    rzp.open();
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setShowErrors(true);
    if (!valid) return;
    setBusy(true);
    setError(null);
    try {
      await loadRazorpay();
      // Re-use the subscription if they closed the window and came back
      const s =
        started ??
        (await api<Started>("/api/public/signup", {
          method: "POST",
          body: JSON.stringify({
            company_name: company.trim(),
            slug,
            admin_name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.replace(/\D/g, "").slice(-10),
            password,
            plan,
            cycle,
            seats,
          }),
        }));
      setStarted(s);
      openCheckout(s);
    } catch (e) {
      setBusy(false);
      setError((e as Error).message);
    }
  }

  const lock = !!started; // details are fixed once the subscription exists

  if (done) {
    return (
      <div ref={topRef} className="card" style={{ maxWidth: 720 }}>
        <span className="label">You&apos;re in</span>
        <h1 className="display h2" style={{ margin: "10px 0 14px" }}>Your portal is ready.</h1>
        <p className="lede">
          Log in at <a href={done.portal_url}><strong>{done.portal_url.replace("https://", "")}</strong></a> with{" "}
          <strong>{done.admin_email}</strong> and the password you just chose. Your trial runs until{" "}
          {new Date(done.trial_ends_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}.
        </p>
        <ol style={{ margin: "22px 0", paddingLeft: "1.2em", display: "grid", gap: 8 }}>
          <li>Set your office location and geofence radius in <b>Settings</b>.</li>
          <li>Import your employees from a CSV file, or add them one by one.</li>
          <li>Ask your team to install the app from <a href={SITE.playStore}>Google Play</a> and log in.</li>
        </ol>
        <a className="btn btn-ink btn-lg" href={done.portal_url}>Open my portal</a>
      </div>
    );
  }

  return (
    <div className="form-grid" ref={topRef}>
      <form className="card" onSubmit={onSubmit} noValidate>
        {error && (
          <div className="alert alert-err" role="alert" style={{ marginBottom: 22 }}>{error}</div>
        )}

        <fieldset className="fieldset" disabled={lock}>
          <legend className="h3">Your company</legend>
          <div className="field" data-invalid={showErrors && !!errs.company}>
            <label htmlFor="company">Company name</label>
            <input id="company" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Sharma Diagnostics" />
            {showErrors && errs.company && <span className="err">{errs.company}</span>}
          </div>
          <div className="field">
            <label htmlFor="slug">Company ID</label>
            <div className="slug-field">
              <input
                id="slug"
                value={slug}
                onChange={(e) => { setSlugTouched(true); setSlug(slugify(e.target.value)); }}
                placeholder="sharma-diagnostics"
                aria-describedby="slug-status"
                autoCapitalize="none"
                spellCheck={false}
              />
              <span>.{SITE.portalDomain}</span>
            </div>
            <span id="slug-status" aria-live="polite">
              {slugState.state === "checking" && <span className="hint">Checking…</span>}
              {slugState.state === "ok" && <span className="ok">✓ Available. This also becomes your branded address.</span>}
              {slugState.state === "taken" && <span className="err">{slugState.reason}</span>}
              {slugState.state === "error" && <span className="hint">Couldn&apos;t check right now; we&apos;ll check again when you continue.</span>}
              {slugState.state === "idle" && <span className="hint">A short ID for your company, also used for your branded portal address.</span>}
            </span>
          </div>
        </fieldset>

        <fieldset className="fieldset" disabled={lock}>
          <legend className="h3">Plan</legend>
          <div className="plan-pick" role="radiogroup" aria-label="Plan">
            {PLANS.map((p) => (
              <label key={p.id}>
                <input type="radio" name="plan" value={p.id} checked={plan === p.id} onChange={() => setPlan(p.id)} />
                <b>{p.name}</b>
                <span>{inr(p.monthly)} / employee / month</span>
              </label>
            ))}
          </div>
          <div className="row2">
            <div className="field">
              <label htmlFor="cycle">Billing</label>
              <select id="cycle" value={cycle} onChange={(e) => setCycle(e.target.value as Cycle)}>
                <option value="monthly">Monthly</option>
                <option value="annual">Yearly (2 months free)</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="seats">Employees</label>
              <input
                id="seats"
                type="number"
                inputMode="numeric"
                min={MIN_SEATS}
                value={seats}
                onChange={(e) => setSeats(Math.max(0, Math.round(Number(e.target.value) || 0)))}
                onBlur={() => setSeats((s) => Math.max(MIN_SEATS, Math.min(s, 5000)))}
              />
              <span className="hint">Minimum {MIN_SEATS}. You can change this later.</span>
            </div>
          </div>
        </fieldset>

        <fieldset className="fieldset" disabled={lock}>
          <legend className="h3">Your admin login</legend>
          <div className="row2">
            <div className="field" data-invalid={showErrors && !!errs.name}>
              <label htmlFor="name">Full name</label>
              <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
              {showErrors && errs.name && <span className="err">{errs.name}</span>}
            </div>
            <div className="field" data-invalid={showErrors && !!errs.phone}>
              <label htmlFor="phone">Mobile number</label>
              <input id="phone" type="tel" inputMode="tel" autoComplete="tel-national" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="98xxxxxxxx" />
              {showErrors && errs.phone && <span className="err">{errs.phone}</span>}
            </div>
          </div>
          <div className="field" data-invalid={showErrors && !!errs.email}>
            <label htmlFor="email">Work email</label>
            <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            {showErrors && errs.email && <span className="err">{errs.email}</span>}
          </div>
          <div className="field" data-invalid={showErrors && !!errs.password}>
            <label htmlFor="password">Password</label>
            <input id="password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <span className={showErrors && errs.password ? "err" : "hint"}>At least 8 characters. You&apos;ll use this to log in to the portal.</span>
          </div>
          <label className="check">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            <span>
              I agree to the <Link href="/terms" target="_blank">terms</Link>, <Link href="/privacy" target="_blank">privacy policy</Link> and{" "}
              <Link href="/refund" target="_blank">refund &amp; cancellation policy</Link>.
            </span>
          </label>
          {showErrors && errs.agree && <span className="err">{errs.agree}</span>}
        </fieldset>

        <button className="btn btn-ink btn-lg" type="submit" disabled={busy} style={{ width: "100%" }}>
          {busy ? "Opening Razorpay…" : started ? "Continue to AutoPay setup" : "Continue to AutoPay setup — ₹0 today"}
        </button>
        <p className="hint" style={{ textAlign: "center", margin: "12px 0 0" }}>
          Razorpay may place a small refundable authorisation to verify your card or UPI.
        </p>
      </form>

      <aside className="summary card" aria-label="Order summary">
        <span className="label">Summary</span>
        <h2 className="h3">{selected.name} plan</h2>
        <dl>
          <div><dt>Employees</dt><dd>{Math.max(seats, MIN_SEATS)}</dd></div>
          <div><dt>Price</dt><dd>{inr(perEmployee(selected, cycle))} / employee / {cycle === "monthly" ? "month" : "year"}</dd></div>
          <div><dt>After the trial</dt><dd>{inr(total(selected, cycle, Math.max(seats, MIN_SEATS)))} / {cycle === "monthly" ? "month" : "year"}</dd></div>
          <div><dt>First charge</dt><dd>{trialEnds}</dd></div>
          <div className="due"><dt>Due today</dt><dd>₹0</dd></div>
        </dl>
        <p className="hint" style={{ margin: 0 }}>
          Payments are processed securely by Razorpay for {SITE.company}. Cancel before {trialEnds} and you won&apos;t be charged.
        </p>
      </aside>
    </div>
  );
}

