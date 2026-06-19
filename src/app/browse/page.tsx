"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import Link from "next/link";
import styles from "./page.module.css";
import {
  Search, Filter, MapPin, Clock, DollarSign, Users,
  Star, SlidersHorizontal, ChevronDown, X, Zap
} from "lucide-react";

const CATEGORIES = [
  "All", "Electronics", "Auto Parts", "Footwear", "Clothing",
  "Medicine & Health", "Construction", "Food & Groceries", "Other"
];

const ALL_REQUESTS = [
  { id: "req-001", title: "iPhone 15 Pro Max 256GB – Natural Titanium", category: "Electronics", emoji: "📱", budget: "$950–$1,100", reward: "$55", deadline: "3h", location: "Lagos Island", submissions: 4, requester: "Adaeze O.", rating: 4.9, urgency: "high" },
  { id: "req-002", title: "Toyota Camry 2018–2020 Front Brake Pads (OEM)", category: "Auto Parts", emoji: "🚗", budget: "$40–$70", reward: "$25", deadline: "6h", location: "Ikeja", submissions: 7, requester: "Emeka F.", rating: 4.7, urgency: "medium" },
  { id: "req-003", title: "Nike Air Force 1 '07 White, Size EU 43", category: "Footwear", emoji: "👟", budget: "$80–$120", reward: "$20", deadline: "Tomorrow", location: "Victoria Island", submissions: 2, requester: "Chisom A.", rating: 5.0, urgency: "low" },
  { id: "req-004", title: "Siemens 3VA Circuit Breaker 40A 3-Pole", category: "Electronics", emoji: "⚡", budget: "$60–$90", reward: "$30", deadline: "4h", location: "Oshodi", submissions: 1, requester: "BuildPro Ltd.", rating: 4.8, urgency: "high" },
  { id: "req-005", title: "Panadol Extra Advance 500mg – 200 tablets", category: "Medicine & Health", emoji: "💊", budget: "$15–$25", reward: "$10", deadline: "2h", location: "Surulere", submissions: 5, requester: "Fatima K.", rating: 4.6, urgency: "high" },
  { id: "req-006", title: "Canon EOS R50 + 18-45mm Kit Lens", category: "Electronics", emoji: "📸", budget: "$620–$750", reward: "$50", deadline: "12h", location: "Lekki Phase 1", submissions: 3, requester: "NovaPix Studio", rating: 4.9, urgency: "medium" },
  { id: "req-007", title: "Michelin Pilot Sport 4 205/55R16 Tire", category: "Auto Parts", emoji: "🔧", budget: "$120–$160", reward: "$35", deadline: "8h", location: "Apapa", submissions: 2, requester: "MotoShop NG", rating: 4.5, urgency: "medium" },
  { id: "req-008", title: "Adidas Yeezy Boost 350 V2 – Beluga, Size 42", category: "Footwear", emoji: "👟", budget: "$200–$280", reward: "$40", deadline: "3 days", location: "Lekki", submissions: 0, requester: "Chuka M.", rating: 4.3, urgency: "low" },
  { id: "req-009", title: "Samsung Galaxy S24 Ultra 512GB Titanium Black", category: "Electronics", emoji: "📱", budget: "$1,100–$1,300", reward: "$65", deadline: "6h", location: "Lagos Island", submissions: 3, requester: "TechBiz Lagos", rating: 4.9, urgency: "high" },
];

const URGENCY_STYLES: Record<string, { label: string; color: string; bg: string; border: string }> = {
  high: { label: "Urgent", color: "#ef4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.25)" },
  medium: { label: "Active", color: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.25)" },
  low: { label: "Open", color: "#22c55e", bg: "rgba(34,197,94,0.1)", border: "rgba(34,197,94,0.25)" },
};

export default function BrowsePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = ALL_REQUESTS.filter((r) => {
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) || r.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || r.category === category;
    return matchSearch && matchCat;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "reward") return parseInt(b.reward.replace(/\D/g, "")) - parseInt(a.reward.replace(/\D/g, ""));
    if (sort === "submissions") return b.submissions - a.submissions;
    return 0;
  });

  return (
    <>
      <Navbar />
      <div className={styles.page}>
        <div className={styles.bg} />
        <div className="container">
          {/* Page Header */}
          <div className={styles.header}>
            <div>
              <h1 className={styles.title}>Browse Requests</h1>
              <p className={styles.subtitle}>
                {sorted.length} open bounties · Earn by finding what people need
              </p>
            </div>
            <Link href="/post-request" className="btn btn-primary">
              + Post a Request
            </Link>
          </div>

          {/* Search & Filters */}
          <div className={styles.controls}>
            <div className={styles.searchBar}>
              <Search size={17} className={styles.searchIcon} />
              <input
                id="browse-search"
                type="text"
                placeholder="Search requests..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={styles.searchInput}
              />
              {search && (
                <button className={styles.clearSearch} onClick={() => setSearch("")}>
                  <X size={14} />
                </button>
              )}
            </div>

            <div className={styles.sortSelect}>
              <SlidersHorizontal size={15} />
              <select
                id="browse-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className={styles.select}
              >
                <option value="newest">Newest First</option>
                <option value="reward">Highest Reward</option>
                <option value="submissions">Most Active</option>
              </select>
              <ChevronDown size={14} />
            </div>

            <button
              className={`btn btn-ghost btn-sm ${styles.filterToggle}`}
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={15} /> Filters
            </button>
          </div>

          {/* Categories */}
          <div className={styles.catRow}>
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={`${styles.catBtn} ${category === c ? styles.catActive : ""}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          {sorted.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyEmoji}>🔍</span>
              <h3>No requests found</h3>
              <p>Try adjusting your search or filters</p>
              <button className="btn btn-ghost" onClick={() => { setSearch(""); setCategory("All"); }}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {sorted.map((req) => {
                const urg = URGENCY_STYLES[req.urgency];
                return (
                  <div key={req.id} className={styles.card}>
                    <div className={styles.cardTop}>
                      <div className={styles.cardTopLeft}>
                        <span className={styles.emoji}>{req.emoji}</span>
                        <span className="badge badge-neutral">{req.category}</span>
                        <span
                          className="badge"
                          style={{ background: urg.bg, color: urg.color, border: `1px solid ${urg.border}` }}
                        >
                          {urg.label}
                        </span>
                      </div>
                      <div className={styles.rewardBadge}>
                        <DollarSign size={11} />{req.reward}
                      </div>
                    </div>

                    <h3 className={styles.cardTitle}>{req.title}</h3>

                    <div className={styles.cardMeta}>
                      <span><DollarSign size={12} /> {req.budget}</span>
                      <span><Clock size={12} /> {req.deadline}</span>
                      <span><MapPin size={12} /> {req.location}</span>
                    </div>

                    <div className={styles.cardFooter}>
                      <div className={styles.requesterRow}>
                        <div className="avatar avatar-sm">{req.requester.charAt(0)}</div>
                        <div>
                          <span className={styles.requesterName}>{req.requester}</span>
                          <div className={styles.requesterRating}>
                            <Star size={9} fill="currentColor" /> {req.rating}
                          </div>
                        </div>
                      </div>
                      <div className={styles.cardActions}>
                        <span className={styles.subsCount}>
                          <Users size={11} /> {req.submissions}
                        </span>
                        <Link href={`/request/${req.id}`} className="btn btn-primary btn-sm">
                          <Zap size={13} /> Hunt It
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
