import { MIN_SEATS, TRIAL_DAYS } from "@/lib/plans";

export const FAQS: [string, string][] = [
  [
    "What happens during the free trial?",
    `You get the full plan you picked for ${TRIAL_DAYS} days. At signup you authorise a card or UPI AutoPay mandate through Razorpay; nothing is charged until the trial ends. Cancel before then and you pay nothing.`,
  ],
  [
    "How is the price calculated?",
    `Per employee on your register, per month (or per year on yearly billing, where you pay for 10 months and get 12). The minimum is ${MIN_SEATS} employees. If your headcount changes, write to us and we'll adjust the subscription.`,
  ],
  [
    "Can someone fake their attendance?",
    "Every check-in needs a live selfie from the phone's front camera and records the phone's location, so buddy punching and checking in from home are easy to spot. Admins see the selfie and location against each entry.",
  ],
  [
    "Does it work for night shifts and rotating weekly offs?",
    "Yes. Upload a monthly roster with day shift, night shift or weekly off for each person and date. Re-upload whenever the plan changes.",
  ],
  [
    "Which phones does the app support?",
    "The employee app is on Google Play for Android phones now. The iPhone app is in testing and will be on the App Store soon. Admins use the web portal from any browser.",
  ],
  [
    "Do we need biometric machines?",
    "No. HR360Flow replaces the machine with the phones your staff already carry, so there is no hardware to buy, install or repair.",
  ],
  [
    "Can we bring our existing employee list?",
    "Yes. Import employees from a CSV file. Column names are matched flexibly, and anyone already in the system is updated instead of duplicated.",
  ],
  [
    "Who owns the data?",
    "You do. Export your attendance any time. If you close your account, your organisation's data is deleted within 90 days.",
  ],
];

export function Faq() {
  return (
    <div className="faq">
      <div className="section-head" style={{ marginBottom: 0 }}>
        <span className="label">Questions</span>
        <h2 id="faq-h" className="display h2">Things owners ask before they sign up.</h2>
      </div>
      <div>
        {FAQS.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
