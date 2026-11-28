"use client";

import Link from "next/link";
import { useState } from "react";
import { ANNUAL_MONTHS_CHARGED, Cycle, ENTERPRISE, MIN_SEATS, PLANS, TRIAL_DAYS, inr, perEmployee, total } from "@/lib/plans";
import { SITE } from "@/lib/site";

const MAX_SLIDER = 500;

export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>("monthly");
  const [seats, setSeats] = useState(25);

  const setSeatsSafe = (n: number) => setSeats(Math.max(MIN_SEATS, Math.min(5000, Math.round(n) || MIN_SEATS)));

  return (
    <div>
      <div className="price-controls">
        <div className="cycle" role="group" aria-label="Billing period">
          <button type="button" aria-pressed={cycle === "monthly"} onClick={() => setCycle("monthly")}>Monthly</button>
          <button type="button" aria-pressed={cycle === "annual"} onClick={() => setCycle("annual")}>
            Yearly<em>2 months free</em>
          </button>
        </div>
        <div className="seats">
          <div className="seats-top">
            <label htmlFor="seats-range">How many employees?</label>
            <output htmlFor="seats-range">{seats}</output>
          </div>
          <input
            id="seats-range"
            type="range"
            min={MIN_SEATS}
            max={MAX_SLIDER}
            step={5}
            value={Math.min(seats, MAX_SLIDER)}
            onChange={(e) => setSeatsSafe(Number(e.target.value))}
          />
          <span className="hint">
            Or type it:{" "}
            <input
              className="seats-input"
              type="number"
              min={MIN_SEATS}
              aria-label="Number of employees"
              value={seats}
              onChange={(e) => setSeatsSafe(Number(e.target.value))}
            />{" "}
            · minimum {MIN_SEATS}
          </span>
        </div>
      </div>

      <div className="plans">
        {PLANS.map((p) => (
          <article key={p.id} className="plan" data-featured={p.id === "growth"}>
            {p.id === "growth" && <span className="plan-badge">Most teams pick this</span>}
            <h3 className="h3">{p.name}</h3>
            <p>{p.pitch}</p>
            <div className="plan-price">
              <b>{inr(perEmployee(p, cycle))}</b>
              <span>
                per employee
                <br />
                {cycle === "monthly" ? "per month" : "per year"}
              </span>
            </div>
            <div className="plan-total">
              {seats} employees = <strong>{inr(total(p, cycle, seats))}</strong>/{cycle === "monthly" ? "month" : "year"}
              <br />
              First charge after the {TRIAL_DAYS}-day trial
            </div>
            <Link
              href={`/signup?plan=${p.id}&cycle=${cycle}&seats=${seats}`}
              className={`btn ${p.id === "growth" ? "btn-ink" : "btn-line"}`}
            >
              Start {p.name} trial
            </Link>
            <ul>
              {p.includesFrom && <li className="includes" style={{ display: "block" }}>{p.includesFrom}</li>}
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </article>
        ))}
        <article className="plan plan-ent">
          <h3 className="h3">{ENTERPRISE.name}</h3>
          <p>{ENTERPRISE.pitch}</p>
          <div className="plan-price"><b style={{ fontSize: "1.9rem" }}>Let&apos;s talk</b></div>
          <a className="btn btn-line" href={`mailto:${SITE.salesEmail}?subject=HR360Flow%20Enterprise%20enquiry`}>
            Email sales
          </a>
          <ul>
            <li className="includes" style={{ display: "block" }}>Everything in Business, plus</li>
            {ENTERPRISE.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </article>
      </div>

      <div className="price-fine">
        <span>✓ {TRIAL_DAYS}-day free trial on every plan</span>
        <span>✓ Pay by card or UPI AutoPay through Razorpay</span>
        <span>✓ Yearly = {ANNUAL_MONTHS_CHARGED} months&apos; price for 12</span>
        <span>✓ Cancel before the trial ends and you pay nothing</span>
      </div>
    </div>
  );
}
