"use client";

import { useEffect, useState } from "react";

// Sample staff for the illustration — not real people or customers.
const CHECKINS = [
  { name: "Rohit Verma", where: "Home collection · HSR Layout", time: "07:46", img: "/images/lab.jpg", pos: "56% 22%" },
  { name: "Ananya Rao", where: "Lajpat Nagar clinic · 18 m", time: "08:52", img: "/images/clinic.jpg", pos: "52% 18%" },
  { name: "Imran Qureshi", where: "Johari Bazaar, Jaipur", time: "09:04", img: "/images/field.jpg", pos: "38% 22%" },
  { name: "Meera Pillai", where: "FC Road store · 9 m", time: "09:11", img: "/images/retail.jpg", pos: "58% 26%" },
  { name: "Kavya Shah", where: "Head office · 12 m", time: "09:28", img: "/images/office.jpg", pos: "34% 24%" },
  { name: "Suresh Yadav", where: "Gurugram warehouse", time: "21:58", img: "/images/warehouse.jpg", pos: "62% 30%" },
];

const WEEK = [
  { d: "Mon", v: 88 }, { d: "Tue", v: 92 }, { d: "Wed", v: 85 }, { d: "Thu", v: 94 },
  { d: "Fri", v: 90 }, { d: "Sat", v: 78 }, { d: "Today", v: 96 },
];

export function HeroProduct() {
  const [n, setN] = useState(3);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setN((x) => (x >= CHECKINS.length ? 2 : x + 1)), 2200);
    return () => clearInterval(t);
  }, []);

  const shown = CHECKINS.slice(0, n).reverse().slice(0, 4);
  const TOTAL = 160;
  const present = 130 + n * 2;

  return (
    <div className="stage" aria-hidden="true">
      <div className="dash">
        <div className="dash-bar">
          <i /><i /><i />
          <span>admin.hr360flow.com/org/dashboard</span>
        </div>
        <div className="dash-body">
          <nav className="dash-side">
            <b>▣ Sharma Diagnostics</b>
            <span className="on">Dashboard</span>
            <span>Attendance</span>
            <span>Employees</span>
            <span>Leaves</span>
            <span>Roster</span>
            <span>Regularizations</span>
            <span>Payslips</span>
            <span>Settings</span>
          </nav>
          <div className="dash-main">
            <div className="dash-title">
              <h4>Today&apos;s attendance</h4>
              <small>Live · {TOTAL} employees</small>
            </div>
            <div className="kpis">
              <div className="kpi kpi-mint"><small>Present</small><b>{present}</b></div>
              <div className="kpi kpi-amber"><small>Work from home</small><b>4</b></div>
              <div className="kpi kpi-lilac"><small>On leave</small><b>7</b></div>
              <div className="kpi kpi-rose"><small>Not in yet</small><b>{TOTAL - present - 11}</b></div>
            </div>
            <div className="chart">
              <div className="chart-head"><span>Attendance this week</span><span>%</span></div>
              <div className="bars">
                {WEEK.map((w, i) => (
                  <div key={w.d}>
                    <i style={{ height: `${Math.round(w.v * 0.9)}px`, animationDelay: `${0.4 + i * 0.07}s` }} />
                    <small>{w.d}</small>
                  </div>
                ))}
              </div>
            </div>
            <div className="approvals">
              <div className="chart-head"><span>Waiting for your approval</span><span>3</span></div>
              {[
                ["Pooja Nair", "Leave · Fri, 4 Dec", "pill-lilac", "Leave"],
                ["Imran Qureshi", "Missed check-out · 19:40", "pill-amber", "Regularization"],
                ["Kavya Shah", "Work from home · Mon", "pill-mint", "WFH"],
              ].map(([who, what, cls, tag]) => (
                <div className="appr" key={who}>
                  <span className={`pill ${cls}`}>{tag}</span>
                  <b>{who}</b>
                  <small>{what}</small>
                  <span className="appr-btn">Approve</span>
                </div>
              ))}
            </div>
          </div>
          <div className="dash-feed">
            <h5><span className="live-dot" /> Live check-ins</h5>
            {shown.map((c) => (
              <div className="feed-item" key={c.name}>
                <img src={c.img} alt="" style={{ objectPosition: c.pos }} />
                <div>
                  <b>{c.name}</b>
                  <small>{c.where}</small>
                </div>
                <time>{c.time}</time>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="phone-float">
        <div className="phone">
          <div className="phone-screen">
            <div className="phone-cam">
              <img src="/images/clinic.jpg" alt="" />
            </div>
            <div className="phone-ok">
              <b>Checked in · 08:52</b>
              <div className="row"><span>Selfie</span><span>✓ Verified</span></div>
              <div className="row"><span>Location</span><span>✓ 18 m from office</span></div>
              <div className="phone-btn">Have a good shift, Ananya</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
