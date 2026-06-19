"use client";

import styles from "./TrustStats.module.css";
import { Shield, Lock, Camera, AlertTriangle, CheckCircle } from "lucide-react";

const STATS = [
  { value: "98.4%", label: "Success Rate", sublabel: "Requests fulfilled" },
  { value: "47min", label: "Avg. Response", sublabel: "First submission time" },
  { value: "$2.1M", label: "Paid to Hunters", sublabel: "Total bounties distributed" },
  { value: "12,400+", label: "Items Found", sublabel: "Across all categories" },
];

const TRUST_POINTS = [
  {
    icon: Lock,
    title: "Escrow-Protected Payments",
    desc: "Your reward is locked in escrow before hunters start. Funds are only released when you accept a verified submission.",
  },
  {
    icon: Camera,
    title: "Photo Proof Required",
    desc: "Every submission must include a clear photo of the item with price tag and seller details — no exceptions.",
  },
  {
    icon: Shield,
    title: "Verified Hunter Network",
    desc: "Hunters are phone-verified and build ratings over time. Top hunters earn verified badges and access to premium bounties.",
  },
  {
    icon: AlertTriangle,
    title: "Fraud Detection",
    desc: "Our system flags duplicate images, inconsistent location data, and suspicious submission patterns automatically.",
  },
];

export default function TrustStats() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        {/* Stats Bar */}
        <div className={styles.statsBar}>
          {STATS.map((s, i) => (
            <div key={i} className={styles.statItem}>
              <div className={styles.statValue}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
              <div className={styles.statSub}>{s.sublabel}</div>
            </div>
          ))}
        </div>

        {/* Trust Section */}
        <div className={styles.trustSection}>
          <div className={styles.trustHeader}>
            <span className="badge badge-success">
              <CheckCircle size={11} /> Trust & Safety
            </span>
            <h2 className={styles.trustTitle}>
              Built on verified proof,<br />
              <span className="text-gradient">not just promises.</span>
            </h2>
            <p className={styles.trustSubtitle}>
              Every transaction on FindMeThis is backed by our four-layer trust system.
              You pay for results you can verify.
            </p>
          </div>

          <div className={styles.trustGrid}>
            {TRUST_POINTS.map((tp, i) => (
              <div key={i} className={styles.trustCard}>
                <div className={styles.trustCardIcon}>
                  <tp.icon size={22} strokeWidth={1.75} />
                </div>
                <h3 className={styles.trustCardTitle}>{tp.title}</h3>
                <p className={styles.trustCardDesc}>{tp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
