"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Bell, Menu, X, ChevronDown, Zap, Map, Star } from "lucide-react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
        <div className="container">
          <div className={styles.inner}>
            {/* Logo */}
            <Link href="/" className={styles.logo}>
              <div className={styles.logoIcon}>
                <Search size={16} strokeWidth={2.5} />
              </div>
              <span className={styles.logoText}>
                Find<span className="text-gradient">Me</span>This
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className={styles.navLinks}>
              <Link href="/browse" className={styles.navLink}>Browse Requests</Link>
              <Link href="/how-it-works" className={styles.navLink}>How It Works</Link>
              <div className={styles.navDropdown}>
                <button className={styles.navLink}>
                  Earn <ChevronDown size={14} />
                </button>
                <div className={styles.dropdownMenu}>
                  <Link href="/become-hunter" className={styles.dropdownItem}>
                    <Zap size={14} />
                    Become a Hunter
                  </Link>
                  <Link href="/leaderboard" className={styles.dropdownItem}>
                    <Star size={14} />
                    Leaderboard
                  </Link>
                  <Link href="/map" className={styles.dropdownItem}>
                    <Map size={14} />
                    Hunter Map
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Actions */}
            <div className={styles.actions}>
              {/* Notification Bell */}
              <div className={styles.notifWrap}>
                <button
                  id="notif-btn"
                  className={styles.iconBtn}
                  onClick={() => setNotifOpen(!notifOpen)}
                  aria-label="Notifications"
                >
                  <Bell size={18} />
                  <span className={styles.notifBadge}>3</span>
                </button>
                {notifOpen && (
                  <div className={styles.notifDropdown}>
                    <div className={styles.notifHeader}>
                      <span>Notifications</span>
                      <button className={styles.notifClear}>Mark all read</button>
                    </div>
                    {[
                      { icon: "🎯", text: "Hunter found your iPhone 13 request!", time: "2m ago", unread: true },
                      { icon: "💰", text: "Bounty reward received — $25", time: "1h ago", unread: true },
                      { icon: "⭐", text: "You received a 5-star rating", time: "3h ago", unread: true },
                    ].map((n, i) => (
                      <div key={i} className={`${styles.notifItem} ${n.unread ? styles.notifUnread : ""}`}>
                        <span className={styles.notifEmoji}>{n.icon}</span>
                        <div className={styles.notifContent}>
                          <p>{n.text}</p>
                          <span>{n.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/login" className="btn btn-ghost btn-sm">Sign In</Link>
              <Link href="/post-request" className="btn btn-primary btn-sm">
                Post a Request
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                id="mobile-menu-btn"
                className={styles.mobileToggle}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className={styles.mobileMenu}>
            <div className="container">
              <div className={styles.mobileLinks}>
                <Link href="/browse" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Browse Requests</Link>
                <Link href="/how-it-works" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>How It Works</Link>
                <Link href="/become-hunter" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Become a Hunter</Link>
                <Link href="/leaderboard" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Leaderboard</Link>
                <div className={styles.mobileDivider} />
                <Link href="/login" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Sign In</Link>
                <Link href="/post-request" className="btn btn-primary" onClick={() => setMobileOpen(false)}>
                  Post a Request
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Backdrop for notifications */}
      {notifOpen && (
        <div className={styles.backdrop} onClick={() => setNotifOpen(false)} />
      )}
    </>
  );
}
