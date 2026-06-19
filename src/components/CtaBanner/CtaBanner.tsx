"use client";

import styles from "./CtaBanner.module.css";
import Link from "next/link";
import { ArrowRight, Search, Zap } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className={styles.section}>
      <div className={styles.bg} />
      <div className={styles.grid} />
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.content}>
            <h2 className={styles.title}>
              Ready to find what<br />
              you&apos;ve been searching for?
            </h2>
            <p className={styles.subtitle}>
              Post your first request free. Pay only when a hunter delivers verified results.
            </p>
            <div className={styles.actions}>
              <Link href="/post-request" className="btn btn-primary btn-lg">
                <Search size={18} />
                Post a Request — It&apos;s Free
              </Link>
              <Link href="/become-hunter" className={`btn btn-ghost btn-lg ${styles.hunterBtn}`}>
                <Zap size={18} />
                Become a Hunter
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className={styles.decoration}>
            <div className={styles.decoCard}>
              <div className={styles.decoEmoji}>📦</div>
              <div>
                <strong>Item located!</strong>
                <p>iPhone 15 Pro Max · $55 reward paid</p>
              </div>
            </div>
            <div className={`${styles.decoCard} ${styles.decoCard2}`}>
              <div className={styles.decoEmoji}>⚡</div>
              <div>
                <strong>Kwame A. earned $25</strong>
                <p>Brake pads found in Alaba Market</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
