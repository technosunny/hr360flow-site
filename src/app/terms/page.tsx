import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { MIN_SEATS, TRIAL_DAYS } from "@/lib/plans";

export const metadata: Metadata = { title: "Terms of service", description: "The terms for using HR360Flow." };

export default function Terms() {
  return (
    <div className="wrap">
      <article className="legal">
        <h1 className="display h2">Terms of service</h1>
        <p className="updated">Last updated: 28 November 2026</p>

        <h2>1. Acceptance of terms</h2>
        <p>
          By accessing or using HR360Flow, you agree to be bound by these terms. HR360Flow is provided by {SITE.companyLegal}. If you
          do not agree, please do not use the service.
        </p>

        <h2>2. Service description</h2>
        <p>
          HR360Flow is a cloud-based HR and attendance platform including selfie and GPS check-in/out, leave and holidays, shift
          rosters, requests and approvals, payslips, HR documents, employee management, reporting, and a mobile application.
        </p>

        <h2>3. Accounts</h2>
        <p>
          You are responsible for keeping your account credentials confidential. Organisation administrators are responsible for
          managing employee access within their organisation and for having a lawful basis to collect their employees&apos;
          attendance, selfie and location data.
        </p>

        <h2>4. Plans, trial and billing</h2>
        <ul>
          <li>Paid plans are priced per employee, with a minimum of {MIN_SEATS} employees, billed monthly or yearly as chosen at signup. Current prices are on the <Link href="/pricing">pricing page</Link>.</li>
          <li>New organisations get a {TRIAL_DAYS}-day free trial. At signup you authorise a recurring payment mandate (card or UPI AutoPay) through Razorpay. The first charge is made when the trial ends, and then at the start of each billing period.</li>
          <li>If a renewal payment fails and is not resolved, we may suspend the account until it is.</li>
          <li>Changes to headcount or plan take effect from the next billing period unless agreed otherwise.</li>
          <li>Refunds and cancellations are covered by our <Link href="/refund">refund and cancellation policy</Link>.</li>
        </ul>

        <h2>5. Acceptable use</h2>
        <ul>
          <li>Do not misuse the service or try to access it through unauthorised means.</li>
          <li>Do not upload false attendance records or manipulate GPS or selfie data.</li>
          <li>Comply with all applicable local, state and national laws, including labour and data-protection laws.</li>
        </ul>

        <h2>6. Intellectual property</h2>
        <p>
          All content, trademarks and technology associated with HR360Flow are owned by {SITE.company}. You may not reproduce or
          distribute any part of the platform without written consent. Your organisation&apos;s data remains yours.
        </p>

        <h2>7. Limitation of liability</h2>
        <p>
          The service is provided &quot;as is&quot;. To the extent allowed by law, our total liability for any claim is limited to the
          fees you paid us in the three months before the claim. We are not liable for indirect or consequential losses.
        </p>

        <h2>8. Suspension and termination</h2>
        <p>
          We may suspend or terminate accounts that violate these terms or remain unpaid. You may cancel at any time as described in
          the refund and cancellation policy.
        </p>

        <h2>9. Governing law</h2>
        <p>These terms are governed by the laws of India. Any disputes shall be resolved in courts located in New Delhi, India.</p>

        <h2>10. Contact</h2>
        <p>Questions about these terms? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </article>
    </div>
  );
}
