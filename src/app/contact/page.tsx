import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Talk to the HR360Flow team about plans, demos or support." };

export default function ContactPage() {
  return (
    <section className="form-page">
      <div className="wrap">
        <div className="section-head">
          <span className="label">Contact</span>
          <h1 className="display h2">Talk to a person, not a ticket queue.</h1>
          <p className="lede">Write to us for a demo, help moving from your current system, Enterprise pricing, or support on your portal.</p>
        </div>
        <div className="trust" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          <div>
            <h2 className="h3">Sales and demos</h2>
            <p><a href={`mailto:${SITE.salesEmail}?subject=HR360Flow%20demo`}>{SITE.salesEmail}</a></p>
            <p>Tell us your team size and how many locations you run.</p>
          </div>
          <div>
            <h2 className="h3">Support</h2>
            <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p>Include your portal address so we can find your account quickly.</p>
          </div>
          <div>
            <h2 className="h3">Company</h2>
            <p>{SITE.companyLegal}</p>
            <p>New Delhi, India</p>
          </div>
        </div>
        <p className="hint" style={{ marginTop: 40 }}>
          Ready to try it yourself? <Link href="/signup">Start a 14-day free trial</Link>.
        </p>
      </div>
    </section>
  );
}
