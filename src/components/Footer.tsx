import Link from "next/link";
import { Mark } from "./Brand";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <span className="brand">
              <Mark />
              <span className="brand-word">HR360Flow</span>
            </span>
            <p className="foot-credit">A product of {SITE.company}</p>
            <p style={{ margin: "6px 0 0" }}>
              Attendance, leave, shifts and payslips for Indian teams, from one portal and one app.
            </p>
          </div>
          <div>
            <h4>Product</h4>
            <ul>
              <li><Link href="/#features">Features</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/#app">Mobile app</Link></li>
              <li><Link href="/signup">Start free trial</Link></li>
              <li><Link href="/login">Log in</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/privacy">Privacy policy</Link></li>
              <li><Link href="/terms">Terms of service</Link></li>
              <li><Link href="/refund">Refund &amp; cancellation</Link></li>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            </ul>
          </div>
          <div>
            <h4>More from {SITE.company.replace(" Pvt Ltd", "")}</h4>
            <ul>
              {SITE.siblings.map((s) => (
                <li key={s.name} className="sib">
                  <a href={s.href} target="_blank" rel="noopener">{s.name} ↗</a>
                  <small>{s.blurb}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="foot-base">
          <span>© {new Date().getFullYear()} {SITE.companyLegal}. All rights reserved.</span>
          <span>Made in New Delhi, India</span>
        </div>
      </div>
    </footer>
  );
}
