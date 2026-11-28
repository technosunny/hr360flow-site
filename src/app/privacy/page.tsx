import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", description: "How HR360Flow collects, uses and protects personal data." };

export default function Privacy() {
  return (
    <div className="wrap">
      <article className="legal">
        <h1 className="display h2">Privacy policy</h1>
        <p className="updated">Last updated: 28 November 2026</p>

        <h2>1. Who we are</h2>
        <p>
          HR360Flow is a product of {SITE.companyLegal} (&quot;we&quot;, &quot;us&quot;), New Delhi, India. HR360Flow is a cloud-based HR and
          attendance platform made up of a web portal for organisations and a mobile app for their employees. This policy explains
          what personal data we process when you use HR360Flow or this website.
        </p>
        <p>
          When an organisation uses HR360Flow for its employees, that organisation decides why and how employee data is used, and we
          process it on its behalf.
        </p>

        <h2>2. Information we collect</h2>
        <ul>
          <li><strong>Account information:</strong> name, work email, mobile number, employee ID, department, designation and password (stored only as a one-way hash).</li>
          <li><strong>Attendance data:</strong> check-in and check-out times, hours worked, and the selfie taken with the front camera at check-in.</li>
          <li><strong>Location data:</strong> the device&apos;s GPS location at check-in and check-out. If your organisation turns on location tracking, the app may also record your location in the background during work hours to tell your manager when you leave the office geofence.</li>
          <li><strong>HR records:</strong> leave, work-from-home and regularization requests, rosters, payslips, letters, onboarding details and exit records that your organisation adds.</li>
          <li><strong>Device data:</strong> a push-notification token and the platform (Android or iOS) so we can send you notifications.</li>
          <li><strong>Billing data (organisations):</strong> the plan, number of employees and Razorpay subscription and payment references. Card and UPI details are handled by Razorpay; we never see or store them.</li>
        </ul>

        <h2>3. How we use your information</h2>
        <p>
          We use collected information to provide and improve our services, verify attendance, generate reports, process requests
          and approvals, send notifications, bill organisations for their subscription, communicate updates, and keep the platform secure.
        </p>

        <h2>4. Sharing</h2>
        <p>
          We do not sell your personal data. Information is shared with your organisation&apos;s administrators and managers as part of
          attendance and HR management, and with service providers who help us run the platform (such as cloud hosting, Google
          Firebase for push notifications, and Razorpay for payments) under confidentiality obligations. We may disclose information
          where the law requires it.
        </p>

        <h2>5. Permissions on your phone</h2>
        <ul>
          <li><strong>Camera:</strong> to take the check-in selfie.</li>
          <li><strong>Location:</strong> to record where you check in and out, and, only if your organisation enables it, to detect when you leave the office geofence during work hours.</li>
          <li><strong>Notifications:</strong> to tell you when requests are decided or new documents arrive.</li>
        </ul>
        <p>You can withdraw any permission from your phone&apos;s settings; some features will stop working without it.</p>

        <h2>6. Security</h2>
        <p>
          We use industry-standard measures including encrypted connections (HTTPS), hashed passwords, role-based access controls and
          separation of each organisation&apos;s data.
        </p>

        <h2>7. Retention and deletion</h2>
        <p>
          Attendance and HR data is kept while your organisation has an active account. When an account is closed, its data is
          permanently deleted within 90 days, except where we must keep billing records by law.
        </p>

        <h2>8. Your choices</h2>
        <p>
          Employees can ask their organisation&apos;s administrator to correct their records. You can also write to us to access,
          correct or delete your personal data; where we process it for an organisation, we will work with that organisation to respond.
        </p>

        <h2>9. Changes</h2>
        <p>We may update this policy. Material changes will be notified through the portal or by email.</p>

        <h2>10. Contact</h2>
        <p>For privacy questions, write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      </article>
    </div>
  );
}
