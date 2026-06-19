"use client";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import Link from "next/link";
import styles from "./page.module.css";
import { Zap, MapPin, DollarSign, Shield, ArrowRight, CheckCircle } from "lucide-react";

export default function BecomeHunterPage() {
  return (
    <>
      <Navbar />
      <div className={styles.page}>
        <div className={styles.bg} />
        <div className="container">
          <div className={styles.hero}>
            <span className="badge badge-brand"><Zap size={12} /> Hunter Program</span>
            <h1 className={styles.title}>
              Get paid for what you <br />
              <span className="text-gradient">already know.</span>
            </h1>
            <p className={styles.subtitle}>
              Turn your local knowledge of markets, shops, and suppliers into steady income.
              Find items, submit proof, and get paid instantly.
            </p>
            <button className="btn btn-primary btn-lg">
              Apply to be a Hunter <ArrowRight size={18} />
            </button>
          </div>

          <div className={styles.grid}>
            <div className={styles.card}>
              <div className={styles.iconWrap}><DollarSign size={24} /></div>
              <h3>Earn on your schedule</h3>
              <p>Only take requests you want. Hunt while commuting, running errands, or make it a full-time gig.</p>
            </div>
            <div className={styles.card}>
              <div className={styles.iconWrap}><MapPin size={24} /></div>
              <h3>Hyper-local</h3>
              <p>We only show you requests in your area. Use your knowledge of local markets to beat the competition.</p>
            </div>
            <div className={styles.card}>
              <div className={styles.iconWrap}><Shield size={24} /></div>
              <h3>Guaranteed Payouts</h3>
              <p>All rewards are locked in escrow before you start hunting. No haggling, no unpaid work.</p>
            </div>
          </div>

          <div className={styles.requirements}>
            <h3>What you need to start</h3>
            <ul className={styles.reqList}>
              <li><CheckCircle size={16} className={styles.check} /> A smartphone with a good camera</li>
              <li><CheckCircle size={16} className={styles.check} /> Knowledge of local markets and shops</li>
              <li><CheckCircle size={16} className={styles.check} /> Valid ID for verification</li>
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
