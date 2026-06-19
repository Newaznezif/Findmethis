"use client";

import styles from "./Testimonials.module.css";
import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Adaeze Okonkwo",
    role: "Small Business Owner",
    location: "Lagos, Nigeria",
    avatar: "A",
    rating: 5,
    quote: "I needed a specific Siemens relay for a client's generator within 3 hours. FindMeThis had 6 hunters submit locations in 40 minutes. Absolutely incredible.",
    highlight: "Found in 40 minutes",
    category: "requester",
  },
  {
    name: "Kwame Asante",
    role: "Top Hunter · 147 finds",
    location: "Lagos Island",
    avatar: "K",
    rating: 5,
    quote: "I made ₦450,000 last month just hunting during my spare time between deliveries. The app shows me requests near my route and I submit proof on the go.",
    highlight: "₦450,000 in one month",
    category: "hunter",
  },
  {
    name: "Chiamaka Nwosu",
    role: "Event Planner",
    location: "Abuja, Nigeria",
    avatar: "C",
    rating: 5,
    quote: "Planning a 500-person event with 72 hours notice. I posted 14 sourcing requests. FindMeThis hunters covered every single item. The escrow system gave me total peace of mind.",
    highlight: "14 items sourced in 72hrs",
    category: "requester",
  },
  {
    name: "Ibrahim Yusuf",
    role: "University Student · Hunter",
    location: "Ikeja, Lagos",
    avatar: "I",
    rating: 5,
    quote: "As a student who knows the markets well, this is free money. I walk around Alaba market anyway — now I get paid for finding things while I'm there.",
    highlight: "Free money from local knowledge",
    category: "hunter",
  },
  {
    name: "TechFix Repairs",
    role: "Electronics Repair Shop",
    location: "Victoria Island",
    avatar: "T",
    rating: 5,
    quote: "We post parts requests daily. Hunters find hard-to-locate components from smaller vendors we'd never discover ourselves. It's replaced 3 hours of phone calls per day.",
    highlight: "Saves 3hrs of calls daily",
    category: "requester",
  },
  {
    name: "Ngozi Bamidele",
    role: "Top Hunter · 98 finds",
    location: "Surulere, Lagos",
    avatar: "N",
    rating: 5,
    quote: "The trust system is real. Every bounty I complete builds my score. Higher-value bounties are unlocking now that I'm a verified hunter. The growth is real.",
    highlight: "Unlocked premium bounties",
    category: "hunter",
  },
];

export default function Testimonials() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="badge badge-brand">Social Proof</span>
          <h2 className={styles.title}>
            Real results from<br />
            <span className="text-gradient">real people.</span>
          </h2>
          <p className={styles.subtitle}>
            From urgent sourcing to passive income — here's what our community is saying.
          </p>
        </div>

        <div className={styles.grid}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className={`${styles.card} ${t.category === "hunter" ? styles.hunterCard : ""}`}>
              <div className={styles.cardTop}>
                <Quote size={20} className={styles.quoteIcon} />
                <span className={`badge ${t.category === "hunter" ? "badge-brand" : "badge-info"}`}>
                  {t.category === "hunter" ? "⚡ Hunter" : "🎯 Requester"}
                </span>
              </div>

              <p className={styles.quote}>{t.quote}</p>

              <div className={styles.highlight}>
                ✅ {t.highlight}
              </div>

              <div className={styles.footer}>
                <div className="avatar">{t.avatar}</div>
                <div className={styles.footerInfo}>
                  <span className={styles.name}>{t.name}</span>
                  <span className={styles.role}>{t.role} · {t.location}</span>
                </div>
                <div className={styles.stars}>
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <Star key={si} size={12} fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
