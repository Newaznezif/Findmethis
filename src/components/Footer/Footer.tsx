"use client";

import styles from "./Footer.module.css";
import Link from "next/link";
import { Search, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topAccent} />
      <div className="container">
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <div className={styles.logoIcon}><Search size={16} strokeWidth={2.5} /></div>
              <span className={styles.logoText}>
                Find<span className="text-gradient">Me</span>This
              </span>
            </Link>
            <p className={styles.tagline}>
              The physical search marketplace. Real humans, real markets,
              real results — powered by local intelligence.
            </p>
            <div className={styles.socialLinks}>
              {[
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} className={styles.socialBtn}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Platform</h4>
            <div className={styles.links}>
              <Link href="/browse" className={styles.link}>Browse Requests</Link>
              <Link href="/post-request" className={styles.link}>Post a Request</Link>
              <Link href="/become-hunter" className={styles.link}>Become a Hunter</Link>
              <Link href="/how-it-works" className={styles.link}>How It Works</Link>
              <Link href="/leaderboard" className={styles.link}>Hunter Leaderboard</Link>
              <Link href="/pricing" className={styles.link}>Pricing & Fees</Link>
            </div>
          </div>

          {/* Categories */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Categories</h4>
            <div className={styles.links}>
              <Link href="/browse?category=Electronics" className={styles.link}>Electronics</Link>
              <Link href="/browse?category=Auto+Parts" className={styles.link}>Auto Parts</Link>
              <Link href="/browse?category=Footwear" className={styles.link}>Footwear</Link>
              <Link href="/browse?category=Medicine" className={styles.link}>Medicine & Health</Link>
              <Link href="/browse?category=Construction" className={styles.link}>Construction</Link>
              <Link href="/browse?category=Clothing" className={styles.link}>Clothing & Fashion</Link>
            </div>
          </div>

          {/* Company */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Company</h4>
            <div className={styles.links}>
              <Link href="/about" className={styles.link}>About Us</Link>
              <Link href="/blog" className={styles.link}>Blog</Link>
              <Link href="/careers" className={styles.link}>Careers</Link>
              <Link href="/trust-safety" className={styles.link}>Trust & Safety</Link>
              <Link href="/privacy" className={styles.link}>Privacy Policy</Link>
              <Link href="/terms" className={styles.link}>Terms of Service</Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className={styles.newsletter}>
            <h4 className={styles.colTitle}>Stay in the loop</h4>
            <p className={styles.newsletterText}>
              Get updates on new features, high-value requests, and platform news.
            </p>
            <div className={styles.newsletterForm}>
              <input
                id="newsletter-email"
                type="email"
                placeholder="your@email.com"
                className={styles.newsletterInput}
              />
              <button className={`btn btn-primary btn-sm ${styles.newsletterBtn}`} aria-label="Subscribe">
                <ArrowRight size={16} />
              </button>
            </div>
            <div className={styles.contactInfo}>
              <a href="mailto:hello@findmethis.io" className={styles.contactItem}>
                <Mail size={13} /> hello@findmethis.io
              </a>
              <a href="tel:+2348000000000" className={styles.contactItem}>
                <Phone size={13} /> +234 800 000 0000
              </a>
              <span className={styles.contactItem}>
                <MapPin size={13} /> Lagos, Nigeria
              </span>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} FindMeThis. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/privacy" className={styles.bottomLink}>Privacy</Link>
            <Link href="/terms" className={styles.bottomLink}>Terms</Link>
            <Link href="/cookies" className={styles.bottomLink}>Cookies</Link>
          </div>
          <div className={styles.bottomBadge}>
            <span>🇳🇬 Lagos-First · Expanding Globally</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
