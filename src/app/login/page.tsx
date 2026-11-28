import type { Metadata } from "next";
import { PortalFinder } from "./PortalFinder";

export const metadata: Metadata = { title: "Log in", description: "Go to your company's HR360Flow portal." };

export default function LoginPage() {
  return (
    <section className="form-page">
      <div className="wrap" style={{ maxWidth: 640 }}>
        <div className="section-head">
          <span className="label">Admins and managers</span>
          <h1 className="display h2">Go to your company&apos;s portal.</h1>
          <p className="lede">Employees don&apos;t need this page; they log in from the mobile app.</p>
        </div>
        <PortalFinder />
      </div>
    </section>
  );
}
