import type { Metadata } from "next";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { PLANS, ENTERPRISE } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Starter ₹49, Growth ₹79, Business ₹119 per employee a month. Yearly billing gets 2 months free. 14-day free trial.",
};

// Feature → which plans include it (derived from the plan cards so they never disagree)
const ROWS: { label: string; from: "starter" | "growth" | "business" | "enterprise" }[] = [
  ...PLANS.flatMap((p) => p.features.map((f) => ({ label: f, from: p.id }))),
  ...ENTERPRISE.features.map((f) => ({ label: f, from: "enterprise" as const })),
];
const ORDER = ["starter", "growth", "business", "enterprise"];

export default function PricingPage() {
  return (
    <>
      <section className="section" style={{ paddingTop: "clamp(48px,7vw,88px)" }}>
        <div className="wrap">
          <div className="section-head">
            <span className="label">Pricing</span>
            <h1 className="display h1" style={{ fontSize: "clamp(2.4rem,5vw,4.2rem)" }}>Pay for the people on the register.</h1>
            <p className="lede">Every plan starts with 14 days free. Set your headcount to see what you&apos;d pay after that.</p>
          </div>
          <Pricing />
        </div>
      </section>

      <section className="section section-sheet" aria-labelledby="compare-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="compare-h" className="display h2">Compare plans</h2>
          </div>
          <div className="shifts" style={{ padding: 0 }}>
            <table>
              <thead>
                <tr>
                  <th scope="col" style={{ padding: "14px 16px" }}>Feature</th>
                  <th scope="col">Starter</th>
                  <th scope="col">Growth</th>
                  <th scope="col">Business</th>
                  <th scope="col">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.label}>
                    <td style={{ padding: "10px 16px", fontWeight: 500, whiteSpace: "normal" }}>{r.label}</td>
                    {ORDER.map((col) => (
                      <td key={col} aria-label={ORDER.indexOf(col) >= ORDER.indexOf(r.from) ? "Included" : "Not included"}>
                        {ORDER.indexOf(col) >= ORDER.indexOf(r.from) ? (
                          <span style={{ color: "var(--present)", fontWeight: 700 }}>✓</span>
                        ) : (
                          <span style={{ color: "var(--rule)" }}>—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-h">
        <div className="wrap"><Faq /></div>
      </section>
    </>
  );
}
