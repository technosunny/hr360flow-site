import Link from "next/link";
import { Fragment } from "react";
import { HeroProduct } from "@/components/HeroProduct";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { SITE } from "@/lib/site";

const INDUSTRIES = ["Clinics & hospitals", "Diagnostic labs", "Retail chains", "Field sales", "Warehouses", "Offices", "Security & facility teams"];

const PLACES = [
  { img: "/images/clinic.jpg", alt: "Nurse checking her phone at a clinic reception desk", title: "Clinics & hospitals", text: "Day and night shifts from a roster; check-in at the desk, within the office geofence." },
  { img: "/images/field.jpg", alt: "Field sales executive with his scooter outside a shop", title: "Field sales", text: "Check in from the first visit. Location is recorded with every punch." },
  { img: "/images/lab.jpg", alt: "Phlebotomist climbing apartment stairs with a sample bag", title: "Home-collection labs", text: "Early starts, many addresses. Selfies confirm the right person is on the route." },
  { img: "/images/retail.jpg", alt: "Store assistant holding her phone inside a clothing shop", title: "Retail stores", text: "Check in from the shop floor. Weekly offs rotate by roster, not memory." },
  { img: "/images/warehouse.jpg", alt: "Warehouse staff in high-visibility vests walking between racks", title: "Warehouses", text: "The roster says who's on nights and who's off, so the register matches the plan." },
];

const DAY = [
  { t: "08:52", h: "Selfie and location, two taps", p: "Ananya opens the app at the clinic. The front camera takes her selfie and her location is recorded. She's marked present.", tag: "Employee app" },
  { t: "11:20", h: "Leave approved from the team view", p: "Pooja asks for Friday off. Her manager approves it, and the register shows approved leave for that day.", tag: "Manager approvals" },
  { t: "14:05", h: "Out of the geofence mid-shift", p: "With location tracking on, the manager is notified when someone leaves the office radius during work hours.", tag: "Business plan" },
  { t: "19:40", h: "Forgot to check out? Ask, don't edit", p: "Imran sends a regularization request with the right time. Once approved, his hours are recalculated.", tag: "Regularization" },
  { t: "Month end", h: "Ready before payroll", p: "Export the month as a CSV for Excel or payroll software. Upload payslips once; each employee downloads their own.", tag: "Reports · Payslips" },
];

const Ico = ({ d }: { d: string }) => (
  <span className="ico"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg></span>
);

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <img src="/images/hero.jpg" alt="" fetchPriority="high" />
        </div>
        <div className="grid-bg" />
        <div className="glow glow-a" />
        <div className="glow glow-b" />
        <div className="wrap">
          <div className="hero-center">
            <span className="label">Attendance · Leave · Shifts · Payslips</span>
            <h1 className="display h1">
              HR that runs itself,<br />
              <span className="grad">from every phone.</span>
            </h1>
            <p className="lede">
              Your team checks in with a selfie and their location. You get live attendance, leave, shift rosters,
              payslips and approvals in one beautifully simple portal.
            </p>
            <div className="hero-ctas">
              <Link href="/signup" className="btn btn-ink btn-lg">Start 14-day free trial</Link>
              <Link href="/pricing" className="btn btn-line btn-lg">See pricing</Link>
            </div>
            <p className="hero-note">
              <span>₹0 today</span>
              <span>From ₹49 per employee / month</span>
              <span>Android app live</span>
            </p>
          </div>
          <HeroProduct />
          <div className="strip" aria-label="Who uses it">
            {INDUSTRIES.map((i) => <span key={i}>{i}</span>)}
          </div>
        </div>
      </section>

      {/* BENTO FEATURES */}
      <section className="section" id="features" aria-labelledby="features-h">
        <div className="glow glow-c" />
        <div className="wrap">
          <div className="section-head center">
            <span className="label">Everything in one place</span>
            <h2 id="features-h" className="display h2">One system for the people doing the work, <span className="grad">and the people running it.</span></h2>
          </div>

          <div className="bento">
            <div className="tile tile-wide tile-photo">
              <img src="/images/clinic.jpg" alt="Nurse marking attendance on her phone" loading="lazy" />
              <div className="tile-copy">
                <span className="pill pill-glass">✓ Selfie verified · ⌖ 18 m from office</span>
                <h3 className="h3" style={{ fontSize: "1.5rem" }}>Selfie + GPS check-in</h3>
                <p>A live selfie from the front camera and the phone&apos;s location on every check-in and check-out. No buddy punching, no biometric machine.</p>
              </div>
            </div>

            <div className="tile">
              <span className="pill pill-mint">Live</span>
              <h3 className="h3">Attendance register</h3>
              <p>Present, half day, leave, WFH and weekly offs for everyone, every day.</p>
              <div className="viz mini-reg">
                {[
                  ["Ananya R.", "PPPPLPPWPP"],
                  ["Imran Q.", "PPAPPPPWPP"],
                  ["Meera P.", "PWPPPPHPPP"],
                ].map(([n, row]) => (
                  <Fragment key={n}>
                    <span className="n">{n}</span>
                    {row.split("").map((m, i) => <span key={n + i} className={`m m-${m}`}>{m === "W" ? "WO" : m === "H" ? "½" : m}</span>)}
                  </Fragment>
                ))}
              </div>
            </div>

            <div className="tile">
              <span className="pill pill-lilac">Approvals</span>
              <h3 className="h3">Leave, WFH & regularization</h3>
              <p>Employees request from the app. Managers approve in a tap and get push alerts for new requests.</p>
              <div className="viz">
                <div className="toast"><i>✓</i><div>Leave approved<small>Pooja N. · Fri, 4 Dec</small></div></div>
                <div className="toast"><i>✓</i><div>WFH approved<small>Kavya S. · Mon, 7 Dec</small></div></div>
              </div>
            </div>

            <div className="tile">
              <span className="pill pill-amber">Rosters</span>
              <h3 className="h3">Shift rosters from a CSV</h3>
              <p>Day, night and weekly off for each person and date. Re-upload whenever plans change.</p>
              <div className="viz">
                {[["Ananya", "ddnno"], ["Suresh", "nnodd"], ["Meera", "oddnd"]].map(([n, s]) => (
                  <div className="shift-row" key={n}>
                    <span>{n}</span>
                    {s.split("").map((x, i) => <span key={i} className={`shift shift-${x}`}>{x === "d" ? "Day" : x === "n" ? "Night" : "Off"}</span>)}
                  </div>
                ))}
              </div>
            </div>

            <div className="tile">
              <span className="pill pill-rose">Business</span>
              <h3 className="h3">Geofence alerts</h3>
              <p>Set your office radius. Managers hear when someone leaves it during work hours.</p>
              <div className="viz radar"><i /><i /><b /><em>Left radius · 14:05</em></div>
            </div>

            <div className="tile">
              <span className="pill pill-mint">In the app</span>
              <h3 className="h3">Payslips, delivered</h3>
              <p>Upload once a month. Every employee downloads only their own.</p>
              <div className="viz" style={{ display: "grid", placeItems: "center" }}>
                <div className="slipdoc">
                  <b>Payslip · November 2026</b>
                  <div className="r"><span>Days present</span><span>24</span></div>
                  <div className="r"><span>Leave taken</span><span>1</span></div>
                  <div className="r"><span>PDF</span><span>Download ↓</span></div>
                </div>
              </div>
            </div>

            <div className="tile tile-wide">
              <span className="pill pill-lilac">Lifecycle</span>
              <h3 className="h3">From joining form to full-and-final</h3>
              <p>Onboarding form for new joiners, HR letters, employee documents, roles and permissions, and exit tracking, all in the same portal.</p>
              <div className="viz life">
                <span>Onboarding</span><span>Documents</span><span>Letters</span><span>Roles</span><span>Exit</span>
              </div>
            </div>

            <div className="tile tile-full">
              <span className="pill pill-glass">Your brand</span>
              <h3 className="h3">A portal with your logo</h3>
              <p>Your company&apos;s logo and colour on yourcompany.hr360flow.com. Indian holidays and leave types come preloaded.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PLACES */}
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="places-h">
        <div className="wrap">
          <div className="section-head">
            <span className="label">Built for teams on the move</span>
            <h2 id="places-h" className="display h2">Wherever the work starts, <span className="grad">attendance starts there.</span></h2>
          </div>
          <div className="places">
            {PLACES.map((p) => (
              <figure className="place" key={p.title}>
                <img src={p.img} alt={p.alt} loading="lazy" />
                <figcaption><b>{p.title}</b><span>{p.text}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* DAY */}
      <section className="section section-ink" aria-labelledby="day-h">
        <div className="wrap day">
          <div>
            <div className="section-head">
              <span className="label">A working day</span>
              <h2 id="day-h" className="display h2">A working day, <span className="grad">handled.</span></h2>
            </div>
            <ol className="day-list">
              {DAY.map((d) => (
                <li className="day-item" key={d.t}>
                  <time>{d.t}</time>
                  <div>
                    <h3 className="h3">{d.h}</h3>
                    <p>{d.p}</p>
                    <span className="tag">{d.tag}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="day-photo">
            <img src="/images/office.jpg" alt="HR manager reviewing team attendance on a laptop" loading="lazy" />
            <div className="toast"><i>✓</i><div>Leave approved for Pooja N.<small>Friday, 4 December · by Kavya S.</small></div></div>
          </div>
        </div>
      </section>

      {/* ROSTER */}
      <section className="section" aria-labelledby="roster-h">
        <div className="wrap">
          <div className="section-head">
            <span className="label">Shift rosters</span>
            <h2 id="roster-h" className="display h2">Keep your spreadsheet. <span className="grad">We&apos;ll read it.</span></h2>
            <p className="lede">
              Employee ID in the first column, one column per date, and <span className="mono">dayshift</span>, <span className="mono">nightshift</span> or <span className="mono">WOF</span> in each cell.
              Upload again and the new plan replaces the old one.
            </p>
          </div>
          <div className="roster">
            <div className="csv" aria-label="Example roster CSV">
              <span className="hd">employee_id,01-Dec-2026,02-Dec-2026,03-Dec-2026,04-Dec-2026</span>{"\n"}
              EMP014,dayshift,dayshift,<span className="ns">nightshift</span>,<span className="wo">WOF</span>{"\n"}
              EMP022,<span className="ns">nightshift</span>,<span className="ns">nightshift</span>,<span className="wo">WOF</span>,dayshift{"\n"}
              EMP031,<span className="wo">WOF</span>,dayshift,dayshift,dayshift{"\n"}
              EMP047,dayshift,<span className="wo">WOF</span>,<span className="ns">nightshift</span>,<span className="ns">nightshift</span>
            </div>
            <div className="shifts">
              <table>
                <caption className="sr-only">The same roster in HR360Flow</caption>
                <thead><tr><th scope="col">Employee</th><th scope="col">Tue 1</th><th scope="col">Wed 2</th><th scope="col">Thu 3</th><th scope="col">Fri 4</th></tr></thead>
                <tbody>
                  {[["Ananya R.", "d", "d", "n", "o"], ["Suresh Y.", "n", "n", "o", "d"], ["Meera P.", "o", "d", "d", "d"], ["Rohit V.", "d", "o", "n", "n"]].map(([name, ...s]) => (
                    <tr key={name}>
                      <td>{name}</td>
                      {s.map((x, i) => <td key={i}><span className={`shift shift-${x}`}>{x === "d" ? "Day" : x === "n" ? "Night" : "Off"}</span></td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* APP */}
      <section className="section section-ink" id="app" aria-labelledby="app-h">
        <div className="wrap app-band">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <span className="label">The employee app</span>
            <h2 id="app-h" className="display h2">One app for your team. <span className="grad">No machines to maintain.</span></h2>
            <p className="lede">Staff sign in with the details you give them and use the app to check in, apply for leave, send requests and download payslips.</p>
            <div className="stores">
              <a className="store" href={SITE.playStore} target="_blank" rel="noopener">
                <svg width="24" height="26" viewBox="0 0 24 26" aria-hidden="true"><path d="M1 1.5v23l12-11.5z" fill="#34a853"/><path d="M13 13l3.8-3.6L3 1.3z" fill="#fbbc04"/><path d="M13 13l3.8 3.6L3 24.7z" fill="#ea4335"/><path d="M16.8 9.4L22 12.3c1 .6 1 1.8 0 2.4l-5.2 2.9L13 13z" fill="#4285f4"/></svg>
                <span><small>Get it on</small><b>Google Play</b></span>
              </a>
              <span className="store" aria-disabled="true">
                <svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true"><path fill="currentColor" d="M18.2 13.8c0-3 2.5-4.5 2.6-4.6-1.4-2.1-3.6-2.4-4.4-2.4-1.9-.2-3.6 1.1-4.6 1.1-.9 0-2.4-1.1-3.9-1-2 0-3.9 1.2-4.9 3-2.1 3.7-.5 9.1 1.5 12.1 1 1.5 2.2 3.1 3.8 3 1.5-.1 2.1-1 3.9-1s2.3 1 3.9 1c1.6 0 2.6-1.5 3.6-3 1.1-1.7 1.6-3.4 1.6-3.5-.1 0-3.1-1.2-3.1-4.7zM15.2 4.9c.8-1 1.4-2.4 1.2-3.8-1.2.1-2.6.8-3.5 1.8-.8.9-1.4 2.3-1.3 3.7 1.4.1 2.7-.7 3.6-1.7z"/></svg>
                <span><small>iPhone app</small><b>Coming soon</b></span>
              </span>
            </div>
          </div>
          <div className="app-phone" aria-hidden="true">
            <div className="phone">
              <div className="phone-screen">
                <div className="phone-top">
                  <small>Good morning</small>
                  <b>Ananya</b>
                  <div className="phone-timer">03:42:18</div>
                  <small>Checked in at 08:52 · Lajpat Nagar clinic</small>
                </div>
                <div className="phone-body">
                  <div className="phone-row">Leave balance <span>9 days</span></div>
                  <div className="phone-row">This month <span>17 present · 1 leave</span></div>
                  <div className="phone-row">November payslip <span>Download</span></div>
                  <div className="phone-btn">Check out</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="section" id="pricing" aria-labelledby="pricing-h">
        <div className="glow glow-a" style={{ top: "10%", opacity: 0.3 }} />
        <div className="wrap">
          <div className="section-head center">
            <span className="label">Pricing</span>
            <h2 id="pricing-h" className="display h2">Simple per-employee pricing.</h2>
            <p className="lede">Set your headcount and see exactly what you&apos;ll pay after the 14-day trial.</p>
          </div>
          <Pricing />
        </div>
      </section>

      {/* SECURITY */}
      <section className="section" id="security" style={{ paddingTop: 0 }} aria-labelledby="sec-h">
        <div className="wrap">
          <div className="section-head">
            <span className="label">Your data</span>
            <h2 id="sec-h" className="display h2">Attendance data is personal. <span className="grad">We treat it that way.</span></h2>
          </div>
          <div className="trust">
            <div>
              <Ico d="M12 3l8 4v5c0 5-3.4 8.4-8 9-4.6-.6-8-4-8-9V7z" />
              <h3 className="h3">Kept to your company</h3>
              <p>Every organisation&apos;s data is separated. Employees see only their own records.</p>
            </div>
            <div>
              <Ico d="M16 11V7a4 4 0 10-8 0v4M5 11h14v10H5z" />
              <h3 className="h3">Access by role</h3>
              <p>Decide who approves requests, sees payslips or edits employees with roles and permissions.</p>
            </div>
            <div>
              <Ico d="M4 12h16M12 4c2.5 2.7 2.5 13.3 0 16M12 4c-2.5 2.7-2.5 13.3 0 16" />
              <h3 className="h3">Encrypted in transit</h3>
              <p>The portal, app and API talk only over HTTPS. Passwords are stored hashed, never in plain text.</p>
            </div>
            <div>
              <Ico d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
              <h3 className="h3">Yours to export</h3>
              <p>Export your registers any time. Close your account and your data is deleted within 90 days.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-ink" aria-labelledby="faq-h">
        <div className="wrap"><Faq /></div>
      </section>

      {/* FINAL CTA */}
      <section className="section">
        <div className="wrap">
          <div className="final">
            <span className="label">Start today</span>
            <h2 className="display h2" style={{ maxWidth: 760 }}>Your portal can be live <span className="grad">before lunch.</span></h2>
            <p className="lede">Sign up, import employees from a spreadsheet, and share the app. The first charge happens only after 14 days.</p>
            <div className="hero-ctas">
              <Link href="/signup" className="btn btn-ink btn-lg">Start free trial</Link>
              <Link href="/contact" className="btn btn-line btn-lg">Talk to us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
