import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { TRIAL_DAYS } from "@/lib/plans";

export const metadata: Metadata = { title: "Refund & cancellation policy", description: "How trials, cancellations and refunds work for HR360Flow subscriptions." };

export default function Refund() {
  return (
    <div className="wrap">
      <article className="legal">
        <h1 className="display h2">Refund &amp; cancellation policy</h1>
        <p className="updated">Last updated: 28 November 2026</p>

        <h2>Free trial</h2>
        <p>
          Every new organisation gets {TRIAL_DAYS} days free. Razorpay may place a small authorisation to verify your card or UPI
          mandate, which is reversed by Razorpay. If you cancel before the trial ends, you are not charged.
        </p>

        <h2>Cancelling</h2>
        <p>
          You can cancel at any time by writing to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> from your admin email address
          with your company ID. Cancellation stops future renewals. Your portal stays available until the end of the period you have
          already paid for, after which the account is suspended and its data deleted within 90 days. You can export your data before then.
        </p>

        <h2>Refunds</h2>
        <ul>
          <li><strong>Monthly plans:</strong> charges for a month that has started are not refunded.</li>
          <li><strong>Yearly plans:</strong> if you cancel within 30 days of a yearly charge, we refund the unused months. After 30 days, yearly charges are not refunded.</li>
          <li><strong>Charged in error:</strong> if you were charged after cancelling, charged twice, or charged the wrong amount, we refund the extra amount in full.</li>
        </ul>
        <p>
          Approved refunds go back to the original payment method through Razorpay, usually within 5–7 working days of approval
          depending on your bank.
        </p>

        <h2>Changing headcount or plan</h2>
        <p>
          To add or remove employees or change plan, write to us. Changes apply from the next billing period unless we agree otherwise.
        </p>

        <h2>Delivery</h2>
        <p>
          HR360Flow is an online service. There is nothing shipped: your portal is available as soon as signup is complete.
        </p>

        <h2>Contact</h2>
        <p>
          {SITE.companyLegal}, New Delhi, India · <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      </article>
    </div>
  );
}
