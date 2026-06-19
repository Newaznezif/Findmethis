"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import styles from "./page.module.css";
import {
  Search, Upload, MapPin, Clock, DollarSign, Tag, ChevronRight,
  AlertCircle, CheckCircle, Lock, X, Info
} from "lucide-react";

const CATEGORIES = [
  "Electronics", "Auto Parts", "Footwear", "Clothing",
  "Medicine & Health", "Construction", "Food & Groceries",
  "Office Supplies", "Furniture", "Sporting Goods",
  "Books & Stationery", "Musical Instruments", "Other",
];

const DEADLINES = [
  { label: "2 hours", value: "2h" },
  { label: "6 hours", value: "6h" },
  { label: "12 hours", value: "12h" },
  { label: "Today", value: "today" },
  { label: "Tomorrow", value: "tomorrow" },
  { label: "3 days", value: "3d" },
  { label: "1 week", value: "1w" },
];

const STEPS = ["Item Details", "Location & Deadline", "Budget & Reward", "Review & Post"];

type FormData = {
  title: string;
  description: string;
  category: string;
  tags: string;
  location: string;
  deadline: string;
  budgetMin: string;
  budgetMax: string;
  reward: string;
  notes: string;
};

export default function PostRequestPage() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [imageFile, setImageFile] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>({
    title: "",
    description: "",
    category: "",
    tags: "",
    location: "",
    deadline: "",
    budgetMin: "",
    budgetMax: "",
    reward: "",
    notes: "",
  });

  const update = (field: keyof FormData, val: string) =>
    setForm((f) => ({ ...f, [field]: val }));

  const canNext = () => {
    if (step === 0) return form.title.length > 5 && form.category;
    if (step === 1) return form.location && form.deadline;
    if (step === 2) return form.budgetMin && form.reward;
    return true;
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <Navbar />
        <div className={styles.successPage}>
          <div className={styles.successCard}>
            <div className={styles.successIcon}>🎯</div>
            <h1>Request Posted!</h1>
            <p>Your request is live. Hunters in your area are already being notified.</p>
            <div className={styles.successDetails}>
              <div className={styles.successDetail}>
                <CheckCircle size={14} className={styles.successDetailIcon} />
                Escrow activated — reward is secured
              </div>
              <div className={styles.successDetail}>
                <CheckCircle size={14} className={styles.successDetailIcon} />
                Hunters near {form.location || "your location"} notified
              </div>
              <div className={styles.successDetail}>
                <CheckCircle size={14} className={styles.successDetailIcon} />
                Deadline: {DEADLINES.find((d) => d.value === form.deadline)?.label || form.deadline}
              </div>
            </div>
            <div className={styles.successActions}>
              <Link href="/browse" className="btn btn-primary btn-lg">View My Request</Link>
              <Link href="/" className="btn btn-ghost btn-lg">Back to Home</Link>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className={styles.page}>
        <div className={styles.bg} />
        <div className="container">
          <div className={styles.pageHeader}>
            <Link href="/" className={styles.breadcrumb}>Home</Link>
            <ChevronRight size={14} className={styles.breadcrumbSep} />
            <span>Post a Request</span>
          </div>

          <div className={styles.layout}>
            {/* Left: Form */}
            <div className={styles.formSide}>
              <div className={styles.formHeader}>
                <h1 className={styles.formTitle}>Post a Request</h1>
                <p className={styles.formSubtitle}>
                  Tell us what you need. Our hunters will find it.
                </p>
              </div>

              {/* Step indicator */}
              <div className={styles.stepIndicator}>
                {STEPS.map((s, i) => (
                  <div
                    key={i}
                    className={`${styles.stepItem} ${i === step ? styles.stepActive : ""} ${i < step ? styles.stepDone : ""}`}
                    onClick={() => i < step && setStep(i)}
                  >
                    <div className={styles.stepCircle}>
                      {i < step ? <CheckCircle size={14} /> : i + 1}
                    </div>
                    <span className={styles.stepLabel}>{s}</span>
                    {i < STEPS.length - 1 && <div className={styles.stepConnector} />}
                  </div>
                ))}
              </div>

              {/* Step 0: Item Details */}
              {step === 0 && (
                <div className={styles.formStep}>
                  <div className="form-group">
                    <label htmlFor="req-title" className="form-label">
                      Item Title <span className={styles.required}>*</span>
                    </label>
                    <input
                      id="req-title"
                      type="text"
                      className="form-input"
                      placeholder="e.g. iPhone 15 Pro Max 256GB Natural Titanium"
                      value={form.title}
                      onChange={(e) => update("title", e.target.value)}
                    />
                    <span className={styles.fieldHint}>Be as specific as possible — brand, model, size, color</span>
                  </div>

                  <div className="form-group">
                    <label htmlFor="req-desc" className="form-label">
                      Description
                    </label>
                    <textarea
                      id="req-desc"
                      className="form-input"
                      placeholder="Add more details: condition, specific version, what you need it for..."
                      value={form.description}
                      onChange={(e) => update("description", e.target.value)}
                      rows={4}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="req-category" className="form-label">
                      Category <span className={styles.required}>*</span>
                    </label>
                    <select
                      id="req-category"
                      className="form-input"
                      value={form.category}
                      onChange={(e) => update("category", e.target.value)}
                    >
                      <option value="">Select a category</option>
                      {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="req-tags" className="form-label">Tags</label>
                    <input
                      id="req-tags"
                      type="text"
                      className="form-input"
                      placeholder="sealed, original, warranty, etc. (comma separated)"
                      value={form.tags}
                      onChange={(e) => update("tags", e.target.value)}
                    />
                  </div>

                  {/* Photo Upload */}
                  <div className="form-group">
                    <label className="form-label">
                      Reference Photo <span className={styles.optional}>(Optional but recommended)</span>
                    </label>
                    <div
                      id="photo-upload-zone"
                      className={`${styles.uploadZone} ${dragOver ? styles.dragOver : ""} ${imageFile ? styles.hasImage : ""}`}
                      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                      onDragLeave={() => setDragOver(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOver(false);
                        const file = e.dataTransfer.files[0];
                        if (file) setImageFile(URL.createObjectURL(file));
                      }}
                      onClick={() => document.getElementById("photo-input")?.click()}
                    >
                      {imageFile ? (
                        <div className={styles.uploadPreview}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={imageFile} alt="Preview" className={styles.previewImg} />
                          <button
                            className={styles.removeImg}
                            onClick={(e) => { e.stopPropagation(); setImageFile(null); }}
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        <>
                          <Upload size={24} className={styles.uploadIcon} />
                          <p className={styles.uploadText}>Drag & drop or click to upload</p>
                          <span className={styles.uploadHint}>PNG, JPG up to 10MB</span>
                        </>
                      )}
                    </div>
                    <input
                      id="photo-input"
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setImageFile(URL.createObjectURL(file));
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Step 1: Location & Deadline */}
              {step === 1 && (
                <div className={styles.formStep}>
                  <div className="form-group">
                    <label htmlFor="req-location" className="form-label">
                      <MapPin size={14} /> Location <span className={styles.required}>*</span>
                    </label>
                    <input
                      id="req-location"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Lagos Island, Lagos"
                      value={form.location}
                      onChange={(e) => update("location", e.target.value)}
                    />
                    <span className={styles.fieldHint}>Hunters near this location will be notified</span>
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      <Clock size={14} /> Deadline <span className={styles.required}>*</span>
                    </label>
                    <div className={styles.deadlineGrid}>
                      {DEADLINES.map((d) => (
                        <button
                          key={d.value}
                          className={`${styles.deadlinePill} ${form.deadline === d.value ? styles.deadlineActive : ""}`}
                          onClick={() => update("deadline", d.value)}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={styles.infoBox}>
                    <Info size={15} className={styles.infoIcon} />
                    <div>
                      <strong>Shorter deadlines attract more hunters</strong>
                      <p>Requests with under 6-hour deadlines get 3x more submissions on average.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Budget & Reward */}
              {step === 2 && (
                <div className={styles.formStep}>
                  <div className={styles.budgetRow}>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label htmlFor="budget-min" className="form-label">
                        <DollarSign size={14} /> Min Budget
                      </label>
                      <input
                        id="budget-min"
                        type="number"
                        className="form-input"
                        placeholder="e.g. 80"
                        value={form.budgetMin}
                        onChange={(e) => update("budgetMin", e.target.value)}
                      />
                    </div>
                    <div className={styles.budgetDash}>—</div>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label htmlFor="budget-max" className="form-label">Max Budget</label>
                      <input
                        id="budget-max"
                        type="number"
                        className="form-input"
                        placeholder="e.g. 120"
                        value={form.budgetMax}
                        onChange={(e) => update("budgetMax", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="req-reward" className="form-label">
                      Reward Amount <span className={styles.required}>*</span>
                    </label>
                    <div className={styles.rewardInput}>
                      <span className={styles.rewardSymbol}>$</span>
                      <input
                        id="req-reward"
                        type="number"
                        className="form-input"
                        placeholder="e.g. 25"
                        value={form.reward}
                        onChange={(e) => update("reward", e.target.value)}
                        style={{ paddingLeft: "36px" }}
                      />
                    </div>
                    <span className={styles.fieldHint}>
                      Higher rewards attract faster submissions. Platform fee: 10%
                    </span>
                  </div>

                  {form.reward && (
                    <div className={styles.escrowBreakdown}>
                      <div className={styles.escrowRow}>
                        <span>Hunter reward</span>
                        <strong>${form.reward}</strong>
                      </div>
                      <div className={styles.escrowRow}>
                        <span>Platform fee (10%)</span>
                        <strong>${(parseFloat(form.reward || "0") * 0.1).toFixed(2)}</strong>
                      </div>
                      <div className={`${styles.escrowRow} ${styles.escrowTotal}`}>
                        <span>Total escrow deposit</span>
                        <strong>${(parseFloat(form.reward || "0") * 1.1).toFixed(2)}</strong>
                      </div>
                    </div>
                  )}

                  <div className="form-group">
                    <label htmlFor="req-notes" className="form-label">Additional Notes</label>
                    <textarea
                      id="req-notes"
                      className="form-input"
                      placeholder="Any specific requirements for the hunter..."
                      value={form.notes}
                      onChange={(e) => update("notes", e.target.value)}
                      rows={3}
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <div className={styles.formStep}>
                  <div className={styles.reviewCard}>
                    <h3 className={styles.reviewTitle}>Request Summary</h3>
                    <div className={styles.reviewGrid}>
                      <div className={styles.reviewItem}>
                        <span>Item</span>
                        <strong>{form.title || "—"}</strong>
                      </div>
                      <div className={styles.reviewItem}>
                        <span>Category</span>
                        <strong>{form.category || "—"}</strong>
                      </div>
                      <div className={styles.reviewItem}>
                        <span>Location</span>
                        <strong>{form.location || "—"}</strong>
                      </div>
                      <div className={styles.reviewItem}>
                        <span>Deadline</span>
                        <strong>{DEADLINES.find((d) => d.value === form.deadline)?.label || "—"}</strong>
                      </div>
                      <div className={styles.reviewItem}>
                        <span>Budget Range</span>
                        <strong>${form.budgetMin || "—"} – ${form.budgetMax || "—"}</strong>
                      </div>
                      <div className={styles.reviewItem}>
                        <span>Reward</span>
                        <strong className={styles.reviewReward}>${form.reward || "—"}</strong>
                      </div>
                    </div>
                  </div>

                  <div className={styles.escrowNotice}>
                    <Lock size={16} className={styles.escrowIcon} />
                    <div>
                      <strong>Escrow Protection Active</strong>
                      <p>
                        Your total of <strong>${(parseFloat(form.reward || "0") * 1.1).toFixed(2)}</strong> will
                        be held in escrow. It&apos;s only released when you approve a valid submission.
                      </p>
                    </div>
                  </div>

                  <div className={styles.termsRow}>
                    <input type="checkbox" id="terms-agree" className={styles.checkbox} defaultChecked />
                    <label htmlFor="terms-agree" className={styles.termsLabel}>
                      I agree to the{" "}
                      <Link href="/terms" className={styles.termsLink}>Terms of Service</Link>
                      {" "}and{" "}
                      <Link href="/trust-safety" className={styles.termsLink}>Trust & Safety Policy</Link>
                    </label>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className={styles.formNav}>
                {step > 0 && (
                  <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>
                    Back
                  </button>
                )}
                {step < STEPS.length - 1 ? (
                  <button
                    className="btn btn-primary"
                    disabled={!canNext()}
                    onClick={() => setStep(step + 1)}
                    style={{ marginLeft: "auto" }}
                  >
                    Continue <ChevronRight size={16} />
                  </button>
                ) : (
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={handleSubmit}
                    style={{ marginLeft: "auto" }}
                  >
                    <Lock size={16} /> Post Request & Activate Escrow
                  </button>
                )}
              </div>
            </div>

            {/* Right: Tips Panel */}
            <div className={styles.tipsSide}>
              <div className={styles.tipsCard}>
                <h3 className={styles.tipsTitle}>
                  <AlertCircle size={16} className={styles.tipsIcon} /> Tips for Better Results
                </h3>
                <div className={styles.tipsList}>
                  {[
                    { emoji: "📸", tip: "Upload a reference photo — requests with photos get 2x more submissions." },
                    { emoji: "💰", tip: "Set a fair reward. Hunters invest real time and travel to find your item." },
                    { emoji: "⏰", tip: "Shorter deadlines create urgency and attract faster responses." },
                    { emoji: "📍", tip: "Be specific about your location so hunters can search the right area." },
                    { emoji: "🔍", tip: "Include model numbers, colors, sizes — the more specific, the better." },
                  ].map((t, i) => (
                    <div key={i} className={styles.tipItem}>
                      <span className={styles.tipEmoji}>{t.emoji}</span>
                      <p>{t.tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.escrowCard}>
                <Lock size={18} className={styles.escrowCardIcon} />
                <h4>Escrow Protection</h4>
                <p>
                  Your reward deposit is held securely. You only pay when you
                  receive verified proof and choose to release it.
                </p>
              </div>

              <div className={styles.statsCard}>
                <div className={styles.statsMini}>
                  <div>
                    <strong>47 min</strong>
                    <span>Avg. first reply</span>
                  </div>
                  <div>
                    <strong>98%</strong>
                    <span>Success rate</span>
                  </div>
                  <div>
                    <strong>4.2K</strong>
                    <span>Active hunters</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
