import type { Metadata } from "next";
import { SignupForm } from "./SignupForm";

export const metadata: Metadata = {
  title: "Start your free trial",
  description: "Create your HR360Flow portal in two minutes. 14 days free, then from ₹49 per employee a month.",
};

export default function SignupPage() {
  return (
    <section className="form-page">
      <div className="wrap">
        <div className="section-head">
          <span className="label">14 days free</span>
          <h1 className="display h2">Set up your company on HR360Flow.</h1>
          <p className="lede">Two minutes now, and your portal is live. You set up AutoPay with Razorpay; nothing is charged until the trial ends.</p>
        </div>
        <SignupForm />
      </div>
    </section>
  );
}
