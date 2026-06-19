"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, ArrowRight, MapPin, Clock, DollarSign,
  TrendingUp, Shield, Zap, Star, ChevronRight, Users, Package
} from "lucide-react";
import styles from "./Hero.module.css";

const EXAMPLE_SEARCHES = [
  "iPhone 15 Pro Max 256GB Black",
  "Toyota Corolla brake pads 2019",
  "Festac size 10 Air Force One",
  "Siemens circuit breaker 40A",
  "Panadol Extra 500mg (24 tablets)",
];

const LIVE_REQUESTS = [
  { id: 1, title: "Canon EOS R5 Camera Body", category: "Electronics", reward: "$45", time: "4m ago", submissions: 2 },
  { id: 2, title: "Brake pads Toyota Camry 2020", category: "Auto Parts", reward: "$30", time: "11m ago", submissions: 5 },
  { id: 3, title: "Men's Jordans Size 43 OG", category: "Footwear", reward: "$20", time: "22m ago", submissions: 1 },
  { id: 4, title: "Omega-3 Fish Oil 120 capsules", category: "Health", reward: "$15", time: "38m ago", submissions: 3 },
];

export default function Hero() {
  const [query, setQuery] = useState("");
  const [searchPlaceholder] = useState(EXAMPLE_SEARCHES[0]);

  return (
    <section className={styles.hero}>
      {/* Ambient Background */}
      <div className={styles.ambientBg} />
      <div className={styles.gridOverlay} />

      <div className="container">
        <div className={styles.wrapper}>
          {/* Left: Content */}
          <div className={styles.content}>
            {/* Live Badge */}
            <div className={styles.liveBadge}>
              <span className={styles.liveDot} />
              <span>237 active requests right now in Lagos</span>
            </div>

            <h1 className={styles.headline}>
              <span className={styles.headlineMain}>Can't find it?</span>
              <span className={styles.headlineAccent}>
                Let humans <br />
                <span className="text-gradient">find it for you.</span>
              </span>
            </h1>

            <p className={styles.subheadline}>
              Post what you need. Local hunters physically search markets, shops,
              and suppliers — then submit verified proof with price & location.
              You only pay when you get results.
            </p>

            {/* Search Bar */}
            <div className={styles.searchBar}>
              <div className={styles.searchInput}>
                <Search size={20} className={styles.searchIcon} />
                <input
                  id="hero-search"
                  type="text"
                  placeholder={`Try "${searchPlaceholder}"`}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className={styles.input}
                />
              </div>
              <Link href={`/post-request${query ? `?item=${encodeURIComponent(query)}` : ""}`} className={`btn btn-primary btn-lg ${styles.searchBtn}`}>
                Post Request <ArrowRight size={18} />
              </Link>
            </div>

            {/* Quick Categories */}
            <div className={styles.categories}>
              <span className={styles.catLabel}>Popular:</span>
              {["Electronics", "Auto Parts", "Footwear", "Medicine", "Clothing"].map((cat) => (
                <Link key={cat} href={`/browse?category=${cat}`} className={styles.catPill}>
                  {cat}
                </Link>
              ))}
            </div>

            {/* Stats Row */}
            <div className={styles.statsRow}>
              {[
                { value: "12K+", label: "Items Found", icon: Package },
                { value: "4.2K", label: "Active Hunters", icon: Users },
                { value: "98%", label: "Success Rate", icon: TrendingUp },
              ].map((stat, i) => (
                <div key={i} className={styles.stat}>
                  <stat.icon size={14} className={styles.statIcon} />
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live Request Feed */}
          <div className={styles.feedPanel}>
            <div className={styles.feedHeader}>
              <div className={styles.feedTitle}>
                <span className={styles.liveDot} />
                Live Request Feed
              </div>
              <Link href="/browse" className={styles.feedViewAll}>
                View all <ChevronRight size={14} />
              </Link>
            </div>

            <div className={styles.feedList}>
              {LIVE_REQUESTS.map((req) => (
                <div key={req.id} className={styles.feedCard}>
                  <div className={styles.feedCardTop}>
                    <span className="badge badge-neutral">{req.category}</span>
                    <span className={styles.feedTime}>{req.time}</span>
                  </div>
                  <p className={styles.feedTitle2}>{req.title}</p>
                  <div className={styles.feedCardBottom}>
                    <div className={styles.feedReward}>
                      <DollarSign size={12} />
                      {req.reward} reward
                    </div>
                    <div className={styles.feedSubs}>
                      <Users size={12} />
                      {req.submissions} hunter{req.submissions !== 1 ? "s" : ""}
                    </div>
                    <Link href={`/request/${req.id}`} className={`btn btn-xs btn-outline-brand`}>
                      Submit Proof
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <Link href="/become-hunter" className={styles.hunterCta}>
              <Zap size={16} className={styles.hunterCtaIcon} />
              <div>
                <strong>Become a Hunter</strong>
                <p>Earn money finding items for people near you</p>
              </div>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Trust Badges */}
        <div className={styles.trustRow}>
          {[
            { icon: Shield, text: "Escrow-protected payments" },
            { icon: Star, text: "Verified hunters only" },
            { icon: Clock, text: "Avg. 47-minute response" },
            { icon: MapPin, text: "Hyper-local matching" },
          ].map((item, i) => (
            <div key={i} className={styles.trustItem}>
              <item.icon size={15} />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
