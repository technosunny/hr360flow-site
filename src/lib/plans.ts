// Mirrors backend/src/config/plans.ts in the worknest repo. The backend is the
// source of truth for what gets charged (Razorpay plan ids); keep these in sync.
export type PlanId = "starter" | "growth" | "business";
export type Cycle = "monthly" | "annual";

export const MIN_SEATS = 10;
export const TRIAL_DAYS = 14;
export const ANNUAL_MONTHS_CHARGED = 10;

export type Plan = {
  id: PlanId;
  name: string;
  monthly: number; // ₹ per employee per month
  pitch: string;
  includesFrom?: string;
  features: string[];
};

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    monthly: 49,
    pitch: "Attendance and leave for a single office or shop.",
    features: [
      "Selfie + GPS check-in from the employee app",
      "Live attendance board and monthly register",
      "Leave types, balances and holiday calendar",
      "Bulk employee import from CSV",
      "Monthly attendance export (CSV, opens in Excel)",
      "Your own portal at yourname.hr360flow.com",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    monthly: 79,
    pitch: "Shifts, approvals and payslips for teams across sites.",
    includesFrom: "Everything in Starter, plus",
    features: [
      "Shift rosters (day / night / weekly off) by CSV",
      "Regularization and work-from-home requests",
      "Manager approvals with push notifications",
      "Payslips employees download in the app",
      "Employee documents in one place",
    ],
  },
  {
    id: "business",
    name: "Business",
    monthly: 119,
    pitch: "The full employee lifecycle, from joining to exit.",
    includesFrom: "Everything in Growth, plus",
    features: [
      "Office geofence and out-of-office alerts",
      "Onboarding form for new joiners",
      "Offer, appointment and other HR letters",
      "Exit and full-and-final tracking",
      "Custom roles and permissions",
      "Priority support",
    ],
  },
];

export const ENTERPRISE = {
  name: "Enterprise",
  pitch: "500+ employees, multiple entities or custom contracts.",
  features: [
    "Volume pricing",
    "Multiple companies under one account",
    "Assisted data migration and onboarding",
    "Custom agreement and invoicing",
  ],
};

export const perEmployee = (p: Plan, cycle: Cycle) =>
  cycle === "monthly" ? p.monthly : p.monthly * ANNUAL_MONTHS_CHARGED;

export const total = (p: Plan, cycle: Cycle, seats: number) => perEmployee(p, cycle) * seats;

export const inr = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
