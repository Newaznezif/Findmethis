"use client";

import styles from "./FeaturedRequests.module.css";
import { MapPin, Clock, DollarSign, Users, ChevronRight, Star, TrendingUp } from "lucide-react";
import Link from "next/link";

const REQUESTS = [
  {
    id: "req-001",
    title: "iPhone 15 Pro Max 256GB – Natural Titanium",
    category: "Electronics",
    emoji: "📱",
    budget: "$950 – $1,100",
    reward: "$55",
    deadline: "3 hours",
    location: "Lagos Island, Lagos",
    submissions: 4,
    requester: { name: "Adaeze O.", rating: 4.9, reviews: 23 },
    urgency: "high",
    tags: ["sealed box", "receipt required", "original"],
  },
  {
    id: "req-002",
    title: "Toyota Camry 2018–2020 Front Brake Pads (OEM)",
    category: "Auto Parts",
    emoji: "🚗",
    budget: "$40 – $70",
    reward: "$25",
    deadline: "6 hours",
    location: "Ikeja, Lagos",
    submissions: 7,
    requester: { name: "Emeka F.", rating: 4.7, reviews: 11 },
    urgency: "medium",
    tags: ["OEM only", "warranty card"],
  },
  {
    id: "req-003",
    title: "Nike Air Force 1 '07 – White, Size EU 43",
    category: "Footwear",
    emoji: "👟",
    budget: "$80 – $120",
    reward: "$20",
    deadline: "Tomorrow 9am",
    location: "Victoria Island, Lagos",
    submissions: 2,
    requester: { name: "Chisom A.", rating: 5.0, reviews: 6 },
    urgency: "low",
    tags: ["original", "new in box"],
  },
  {
    id: "req-004",
    title: "Siemens 3VA Circuit Breaker 40A 3-Pole",
    category: "Electrical",
    emoji: "⚡",
    budget: "$60 – $90",
    reward: "$30",
    deadline: "4 hours",
    location: "Oshodi, Lagos",
    submissions: 1,
    requester: { name: "BuildPro Ltd.", rating: 4.8, reviews: 89 },
    urgency: "high",
    tags: ["genuine", "datasheet included"],
  },
  {
    id: "req-005",
    title: "Panadol Extra Advance 500mg – 200 tablets",
    category: "Pharmacy",
    emoji: "💊",
    budget: "$15 – $25",
    reward: "$10",
    deadline: "2 hours",
    location: "Surulere, Lagos",
    submissions: 5,
    requester: { name: "Fatima K.", rating: 4.6, reviews: 4 },
    urgency: "high",
    tags: ["expiry 2026+", "sealed"],
  },
  {
    id: "req-006",
    title: "Canon EOS R50 + 18-45mm Kit Lens",
    category: "Electronics",
    emoji: "📸",
    budget: "$620 – $750",
    reward: "$50",
    deadline: "12 hours",
    location: "Lekki Phase 1, Lagos",
    submissions: 3,
    requester: { name: "NovaPix Studio", rating: 4.9, reviews: 34 },
    urgency: "medium",
    tags: ["sealed", "international warranty"],
  },
];

const URGENCY_CONFIG = {
  high: { label: "Urgent", color: "#ef4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.25)" },
  medium: { label: "Active", color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.25)" },
  low: { label: "Open", color: "#22c55e", bg: "rgba(34,197,94,0.1)", border: "rgba(34,197,94,0.25)" },
};

export default function FeaturedRequests() {
  return (
    <section className={`section ${styles.section}`} id="browse">
      <div className="container">
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className="badge badge-brand">
              <TrendingUp size={11} /> Live Requests
            </span>
            <h2 className={styles.title}>
              Open bounties <span className="text-gradient">near you</span>
            </h2>
            <p className={styles.subtitle}>
              Each request is a paid opportunity. Find the item, submit proof, collect your reward.
            </p>
          </div>
          <Link href="/browse" className={`btn btn-secondary ${styles.viewAllBtn}`}>
            View all requests <ChevronRight size={16} />
          </Link>
        </div>

        <div className={styles.grid}>
          {REQUESTS.map((req) => {
            const urgency = URGENCY_CONFIG[req.urgency as keyof typeof URGENCY_CONFIG];
            return (
              <div key={req.id} className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.categoryRow}>
                    <span className={styles.emoji}>{req.emoji}</span>
                    <span className="badge badge-neutral">{req.category}</span>
                    <span
                      className="badge"
                      style={{
                        background: urgency.bg,
                        color: urgency.color,
                        border: `1px solid ${urgency.border}`,
                      }}
                    >
                      <span
                        className="status-dot"
                        style={{ background: urgency.color, width: 6, height: 6 }}
                      />
                      {urgency.label}
                    </span>
                  </div>
                  <div className={styles.rewardBadge}>
                    <DollarSign size={12} />
                    {req.reward}
                  </div>
                </div>

                <h3 className={styles.cardTitle}>{req.title}</h3>

                <div className={styles.tags}>
                  {req.tags.map((tag, i) => (
                    <span key={i} className={styles.tag}>{tag}</span>
                  ))}
                </div>

                <div className={styles.meta}>
                  <div className={styles.metaItem}>
                    <DollarSign size={13} />
                    <span>{req.budget}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <Clock size={13} />
                    <span>{req.deadline}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <MapPin size={13} />
                    <span>{req.location}</span>
                  </div>
                </div>

                <div className={styles.cardFooter}>
                  <div className={styles.requester}>
                    <div className="avatar avatar-sm">
                      {req.requester.name.charAt(0)}
                    </div>
                    <div className={styles.requesterInfo}>
                      <span>{req.requester.name}</span>
                      <div className={styles.requesterRating}>
                        <Star size={10} fill="currentColor" />
                        {req.requester.rating} · {req.requester.reviews} reviews
                      </div>
                    </div>
                  </div>
                  <div className={styles.actions}>
                    <div className={styles.submissionsCount}>
                      <Users size={12} />
                      {req.submissions}
                    </div>
                    <Link href={`/request/${req.id}`} className="btn btn-primary btn-sm">
                      Hunt It
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.bottomCta}>
          <Link href="/browse" className="btn btn-outline-brand btn-lg">
            Browse All Requests <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
