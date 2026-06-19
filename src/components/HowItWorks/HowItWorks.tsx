"use client";

import styles from "./HowItWorks.module.css";
import { FileText, Search, CheckCircle, CreditCard, ArrowDown } from "lucide-react";
import Link from "next/link";

const REQUESTER_STEPS = [
  {
    icon: FileText,
    step: "01",
    title: "Post Your Request",
    desc: "Describe the item, set your budget, upload a photo, and specify a deadline and reward amount.",
    color: "#f97316",
  },
  {
    icon: Search,
    step: "02",
    title: "Hunters Get to Work",
    desc: "Local hunters see your request, physically search markets, shops and suppliers near you.",
    color: "#fbbf24",
  },
  {
    icon: CheckCircle,
    step: "03",
    title: "Review Submissions",
    desc: "Hunters submit photo proof, price, location and seller contact. You pick the best one.",
    color: "#22c55e",
  },
  {
    icon: CreditCard,
    step: "04",
    title: "Pay & Collect",
    desc: "Reward releases from escrow automatically. Item is ready for pickup or delivery.",
    color: "#3b82f6",
  },
];

export default function HowItWorks() {
  return (
    <section className={`section ${styles.section}`} id="how-it-works">
      <div className="container">
        {/* Section Header */}
        <div className={styles.header}>
          <span className="badge badge-brand">How It Works</span>
          <h2 className={styles.title}>
            From request to result —
            <br />
            <span className="text-gradient">in under an hour.</span>
          </h2>
          <p className={styles.subtitle}>
            Four simple steps connect you to a network of real humans
            searching physical markets on your behalf.
          </p>
        </div>

        {/* Steps */}
        <div className={styles.steps}>
          {REQUESTER_STEPS.map((step, i) => (
            <div key={i} className={styles.stepWrapper}>
              <div className={styles.stepCard}>
                <div className={styles.stepNum} style={{ color: step.color }}>
                  {step.step}
                </div>
                <div
                  className={styles.stepIconWrap}
                  style={{ background: `${step.color}18`, borderColor: `${step.color}30` }}
                >
                  <step.icon size={22} style={{ color: step.color }} strokeWidth={1.75} />
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
              {i < REQUESTER_STEPS.length - 1 && (
                <div className={styles.arrow}>
                  <ArrowDown size={20} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Dual CTA */}
        <div className={styles.ctas}>
          <div className={styles.ctaCard}>
            <div className={styles.ctaEmoji}>🎯</div>
            <h3>Need something found?</h3>
            <p>Post a request in under 2 minutes. Set a reward. Wait for results.</p>
            <Link href="/post-request" className="btn btn-primary">
              Post a Request
            </Link>
          </div>

          <div className={styles.ctaDivider}>or</div>

          <div className={styles.ctaCard}>
            <div className={styles.ctaEmoji}>⚡</div>
            <h3>Want to earn money?</h3>
            <p>Browse open requests near you. Find items. Submit proof. Get paid.</p>
            <Link href="/become-hunter" className="btn btn-outline-brand">
              Start Hunting
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
