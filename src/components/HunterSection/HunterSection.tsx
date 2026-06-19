"use client";

import styles from "./HunterSection.module.css";
import { Zap, MapPin, Star, Trophy, ArrowRight, CheckCircle, DollarSign } from "lucide-react";
import Link from "next/link";

const TOP_HUNTERS = [
  { name: "Kwame A.", location: "Lagos Island", completed: 147, rating: 4.97, earnings: "$2,840", badge: "🏆", verified: true },
  { name: "Ngozi B.", location: "Ikeja", completed: 98, rating: 4.94, earnings: "$1,920", badge: "⚡", verified: true },
  { name: "Damilola S.", location: "Surulere", completed: 83, rating: 4.92, earnings: "$1,540", badge: "🎯", verified: true },
  { name: "Abubakar M.", location: "Victoria Island", completed: 71, rating: 4.89, earnings: "$1,310", badge: "🔥", verified: true },
];

const PERKS = [
  { icon: DollarSign, title: "Earn real money", desc: "Collect bounties every time you successfully find and verify an item." },
  { icon: MapPin, title: "Work your area", desc: "Only see requests near you — no travel required beyond your city." },
  { icon: Zap, title: "Instant payouts", desc: "Funds released immediately when your submission is approved." },
  { icon: Trophy, title: "Build reputation", desc: "Verified badges, ratings and hunter rank unlock bigger bounties." },
];

export default function HunterSection() {
  return (
    <section className={`section ${styles.section}`} id="hunters">
      {/* Gradient Accent */}
      <div className={styles.accent} />
      <div className="container">
        <div className={styles.layout}>
          {/* Left */}
          <div className={styles.left}>
            <span className="badge badge-brand">
              <Zap size={11} /> For Hunters
            </span>
            <h2 className={styles.title}>
              Turn your local<br />
              knowledge into<br />
              <span className="text-gradient">cash.</span>
            </h2>
            <p className={styles.subtitle}>
              You know where to find things. Requesters need things found.
              We're the bridge — and we pay you for every successful lead.
            </p>

            <div className={styles.perks}>
              {PERKS.map((perk, i) => (
                <div key={i} className={styles.perk}>
                  <div className={styles.perkIcon}>
                    <perk.icon size={18} />
                  </div>
                  <div>
                    <h4 className={styles.perkTitle}>{perk.title}</h4>
                    <p className={styles.perkDesc}>{perk.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.ctaRow}>
              <Link href="/become-hunter" className="btn btn-primary btn-lg">
                Start Hunting Today <ArrowRight size={18} />
              </Link>
              <span className={styles.ctaNote}>
                <CheckCircle size={14} /> Free to join · Instant access
              </span>
            </div>
          </div>

          {/* Right: Leaderboard */}
          <div className={styles.right}>
            <div className={styles.leaderboard}>
              <div className={styles.lbHeader}>
                <Trophy size={16} className={styles.lbHeaderIcon} />
                <span>Top Hunters This Month</span>
                <Link href="/leaderboard" className={styles.lbViewAll}>Full board</Link>
              </div>

              <div className={styles.lbList}>
                {TOP_HUNTERS.map((hunter, i) => (
                  <div key={i} className={styles.lbRow}>
                    <div className={styles.lbRank}>
                      {i === 0 ? (
                        <span className={styles.rankGold}>#1</span>
                      ) : (
                        <span className={styles.rankNum}>#{i + 1}</span>
                      )}
                    </div>
                    <div className="avatar avatar-sm">
                      {hunter.name.charAt(0)}
                    </div>
                    <div className={styles.lbInfo}>
                      <div className={styles.lbName}>
                        {hunter.name}
                        {hunter.verified && (
                          <CheckCircle size={12} className={styles.verifiedIcon} />
                        )}
                        <span className={styles.lbBadge}>{hunter.badge}</span>
                      </div>
                      <div className={styles.lbMeta}>
                        <MapPin size={10} /> {hunter.location} · {hunter.completed} found
                      </div>
                    </div>
                    <div className={styles.lbRight}>
                      <div className={styles.lbEarnings}>{hunter.earnings}</div>
                      <div className={styles.lbRating}>
                        <Star size={10} fill="currentColor" /> {hunter.rating}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Earnings Summary */}
              <div className={styles.earningsSummary}>
                <div className={styles.earningsItem}>
                  <span className={styles.earningsLabel}>Avg. per bounty</span>
                  <strong>$18</strong>
                </div>
                <div className={styles.earningsDivider} />
                <div className={styles.earningsItem}>
                  <span className={styles.earningsLabel}>Top hunter earns</span>
                  <strong>$2,840<span>/mo</span></strong>
                </div>
                <div className={styles.earningsDivider} />
                <div className={styles.earningsItem}>
                  <span className={styles.earningsLabel}>Active hunters</span>
                  <strong>4.2K</strong>
                </div>
              </div>
            </div>

            {/* Floating card */}
            <div className={styles.floatingCard}>
              <div className={styles.floatingCardInner}>
                <span className={styles.floatingEmoji}>🎯</span>
                <div>
                  <strong>New request near you!</strong>
                  <p>iPhone 15 Pro Max · $55 reward · Lagos Island</p>
                </div>
                <Link href="/browse" className="btn btn-primary btn-xs">Hunt</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
