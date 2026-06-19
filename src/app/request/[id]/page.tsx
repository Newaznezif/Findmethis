"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import Link from "next/link";
import { useParams } from "next/navigation";
import styles from "./page.module.css";
import {
  MapPin, Clock, DollarSign, Upload, AlertCircle,
  ChevronRight, Star, Shield, Lock, Info, Users, Tag, CheckCircle
} from "lucide-react";

export default function RequestDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [submissionStep, setSubmissionStep] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [imageFile, setImageFile] = useState<string | null>(null);

  // Mock data for the request
  const req = {
    id,
    title: "iPhone 15 Pro Max 256GB – Natural Titanium",
    description: "Looking for a brand new, sealed iPhone 15 Pro Max 256GB in Natural Titanium. Must be original with international warranty. I need it by this evening for a birthday gift.",
    category: "Electronics",
    emoji: "📱",
    tags: ["sealed box", "receipt required", "original"],
    budget: "$950 – $1,100",
    reward: "$55",
    deadline: "3 hours left (Today 6:00 PM)",
    location: "Lagos Island, Lagos",
    submissions: 4,
    views: 142,
    urgency: "high",
    requester: { name: "Adaeze O.", rating: 4.9, reviews: 23, joined: "Feb 2024" }
  };

  return (
    <>
      <Navbar />
      <div className={styles.page}>
        <div className={styles.bg} />
        <div className="container">
          <div className={styles.pageHeader}>
            <Link href="/browse" className={styles.breadcrumb}>Browse</Link>
            <ChevronRight size={14} className={styles.breadcrumbSep} />
            <Link href={`/browse?category=${req.category}`} className={styles.breadcrumb}>{req.category}</Link>
            <ChevronRight size={14} className={styles.breadcrumbSep} />
            <span>{req.id}</span>
          </div>

          <div className={styles.layout}>
            {/* Left: Request Details */}
            <div className={styles.mainSide}>
              <div className={styles.reqHeader}>
                <div className={styles.tagsRow}>
                  <span className={styles.emoji}>{req.emoji}</span>
                  <span className="badge badge-neutral">{req.category}</span>
                  <span className="badge badge-error">
                    <span className="status-dot" style={{ background: "var(--error)" }} />
                    Urgent
                  </span>
                </div>
                <h1 className={styles.reqTitle}>{req.title}</h1>
                <div className={styles.reqMeta}>
                  <span><MapPin size={14} /> {req.location}</span>
                  <span><Clock size={14} /> {req.deadline}</span>
                  <span><Users size={14} /> {req.submissions} hunters active</span>
                </div>
              </div>

              <div className={styles.descSection}>
                <h3>Description</h3>
                <p>{req.description}</p>
                <div className={styles.tags}>
                  {req.tags.map((t, i) => (
                    <span key={i} className={styles.tag}><Tag size={12} /> {t}</span>
                  ))}
                </div>
              </div>

              <div className={styles.escrowBanner}>
                <div className={styles.escrowBannerIcon}>
                  <Lock size={20} />
                </div>
                <div className={styles.escrowBannerContent}>
                  <strong>Reward Escrowed</strong>
                  <p>The requester has deposited {req.reward} in escrow. It is guaranteed for the first hunter with an approved submission.</p>
                </div>
                <div className={styles.escrowBannerReward}>
                  {req.reward}
                </div>
              </div>

              {/* Submission Form */}
              <div className={styles.submissionSection} id="submit-proof">
                <div className={styles.submissionHeader}>
                  <h2>Submit Proof</h2>
                  <span className={styles.submissionStepBadge}>Step {submissionStep + 1} of 2</span>
                </div>

                {submissionStep === 0 ? (
                  <div className={styles.subStep}>
                    <div className={styles.infoAlert}>
                      <Info size={16} className={styles.infoAlertIcon} />
                      <p>You must physically locate the item. Do not submit online listings or screenshots.</p>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Photo of the item <span className={styles.required}>*</span></label>
                      <div
                        className={`${styles.uploadZone} ${dragOver ? styles.dragOver : ""} ${imageFile ? styles.hasImage : ""}`}
                        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={(e) => { e.preventDefault(); setDragOver(false); if (e.dataTransfer.files[0]) setImageFile("uploaded"); }}
                        onClick={() => setImageFile("uploaded")}
                      >
                        {imageFile ? (
                          <div className={styles.uploadSuccess}>
                            <CheckCircle size={32} className={styles.successIcon} />
                            <span>Photo attached</span>
                            <button className="btn btn-ghost btn-sm" onClick={(e) => { e.stopPropagation(); setImageFile(null); }}>Change</button>
                          </div>
                        ) : (
                          <>
                            <Upload size={24} className={styles.uploadIcon} />
                            <p className={styles.uploadText}>Upload live photo</p>
                            <span className={styles.uploadHint}>Take a photo showing the item clearly</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Verified Price <span className={styles.required}>*</span></label>
                      <div className={styles.inputWrap}>
                        <DollarSign size={14} className={styles.inputIcon} />
                        <input type="number" className="form-input" placeholder="e.g. 1050" style={{ paddingLeft: "32px" }} />
                      </div>
                    </div>

                    <button
                      className="btn btn-primary"
                      disabled={!imageFile}
                      onClick={() => setSubmissionStep(1)}
                    >
                      Next Step <ChevronRight size={16} />
                    </button>
                  </div>
                ) : (
                  <div className={styles.subStep}>
                    <div className="form-group">
                      <label className="form-label">Store/Seller Name <span className={styles.required}>*</span></label>
                      <input type="text" className="form-input" placeholder="e.g. iStore Connect Alaba" />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Store Address / Location <span className={styles.required}>*</span></label>
                      <input type="text" className="form-input" placeholder="Block B, Shop 14..." />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Seller Contact (Phone) <span className={styles.required}>*</span></label>
                      <input type="text" className="form-input" placeholder="For requester to call them" />
                    </div>

                    <div className={styles.subActions}>
                      <button className="btn btn-ghost" onClick={() => setSubmissionStep(0)}>Back</button>
                      <button className="btn btn-primary">
                        <Lock size={16} /> Submit & Claim Bounty
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Sidebar */}
            <div className={styles.sidebar}>
              <div className={styles.rewardCard}>
                <div className={styles.rewardTop}>
                  <span>Bounty Reward</span>
                  <div className={styles.rewardValue}>{req.reward}</div>
                </div>
                <div className={styles.rewardBottom}>
                  <div className={styles.budgetRow}>
                    <span>Target Budget:</span>
                    <strong>{req.budget}</strong>
                  </div>
                </div>
                <a href="#submit-proof" className="btn btn-primary btn-lg" style={{ width: "100%", marginTop: "16px" }}>
                  Start Hunting
                </a>
              </div>

              <div className={styles.requesterCard}>
                <div className={styles.requesterHeader}>
                  <div className="avatar">{req.requester.name.charAt(0)}</div>
                  <div>
                    <h4 className={styles.requesterName}>{req.requester.name}</h4>
                    <span className={styles.requesterJoined}>Joined {req.requester.joined}</span>
                  </div>
                </div>
                <div className={styles.requesterStats}>
                  <div className={styles.reqStat}>
                    <Star size={14} className={styles.reqStatIcon} />
                    <strong>{req.requester.rating}</strong>
                    <span>{req.requester.reviews} reviews</span>
                  </div>
                  <div className={styles.reqStat}>
                    <Shield size={14} className={styles.reqStatIcon} style={{ color: "var(--success)" }} />
                    <strong>Verified</strong>
                    <span>Payment & ID</span>
                  </div>
                </div>
              </div>

              <div className={styles.safetyCard}>
                <h4 className={styles.safetyTitle}><AlertCircle size={15} /> Hunter Guidelines</h4>
                <ul className={styles.safetyList}>
                  <li>Ensure the item matches exactly (color, size, model).</li>
                  <li>Do not buy the item — you are only finding it.</li>
                  <li>Only submit live photos taken by you.</li>
                  <li>First verified and approved submission gets the reward.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
