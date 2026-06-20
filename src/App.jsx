import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import "./styles.css";

/* ── ANIMATION VARIANTS ── */
const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

/* ── ANIMATED COUNTER ── */
function Counter({ end, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const step = end / 55;
    const timer = setInterval(() => {
      current += step;
      if (current >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ── TALLY MODAL ── */
function WaitlistModal({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-box"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={e => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
          <div className="modal-header">
            <div className="section-label">Limited Spots</div>
            <h2 className="modal-title">Become a Founding Member</h2>
            <p className="modal-sub">Once it's full, it's full.</p>
          </div>
          <iframe
            src="https://tally.so/r/WOQ8PP"
            title="Yachdahv Waitlist"
            className="modal-iframe"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ── DATA ── */
const features = [
  {
    emoji: "✝️",
    title: "Faith-First Matching",
    desc: "We start with where you stand with God — denomination, church life, values — because alignment here changes everything downstream.",
  },
  {
    emoji: "🎯",
    title: "Intentional Only",
    desc: "No casual scrolling. Every person on Yachdahv has declared their readiness for a serious relationship. No mixed signals.",
  },
  {
    emoji: "🤝",
    title: "Real Community",
    desc: "Events, groups, accountability — because healthy relationships don't grow in a vacuum. They need an environment.",
  },
  {
    emoji: "💬",
    title: "Guided Conversations",
    desc: "Our prompts go beyond 'hey' — they help you ask the right questions early so you both know if this is worth pursuing.",
  },
];

const painPoints = [
  "People who say they're Christian but don't live like it",
  "Matches who aren't sure they want marriage",
  "Conversations that die after weeks of effort",
  "Feeling like the only serious person in the room",
];

const steps = [
  { num: "01", title: "Apply & Be Verified", desc: "Share your faith background, values, and relationship goals. We review every single profile by hand." },
  { num: "02", title: "Get Matched Deliberately", desc: "Our team curates connections based on deep compatibility — not just your type or your last three matches." },
  { num: "03", title: "Build Something Real", desc: "Join events, have guided conversations, and let the connection grow the way it was meant to." },
];

/* ── APP ── */
export default function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="page">

      {/* ── MODAL ── */}
      {showModal && <WaitlistModal onClose={() => setShowModal(false)} />}

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-logo">Yachdahv</div>
          <button className="nav-cta" onClick={() => setShowModal(true)}>Join the Waitlist →</button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="badge-dot" />
          Now accepting founding members · Lagos, Nigeria
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          The relationship community<br />
          <span className="gradient-text">built on faith,</span><br />
          not algorithms.
        </motion.h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Yachdahv is an intentional dating community for Christian singles in Lagos who are serious about building something that lasts.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.8 }}
        >
          <button className="btn-primary" onClick={() => setShowModal(true)}>Join as a Founding Member</button>
          <a href="#how" className="btn-ghost">See How It Works ↓</a>
        </motion.div>

        <motion.div
          className="hero-floats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <motion.div className="float-pill fp1" animate={{ y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
            <span>✝️</span> Faith-aligned
          </motion.div>
          <motion.div className="float-pill fp2" animate={{ y: [0, 14, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.6 }}>
            <span>💍</span> Marriage-minded
          </motion.div>
          <motion.div className="float-pill fp3" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1.2 }}>
            <span>🙏</span> Values-first
          </motion.div>
        </motion.div>

        <motion.div
          className="scroll-hint"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={22} />
        </motion.div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="stats-bar">
        {[
          { value: null, label: "500+ founding spots", raw: 500, suffix: "+" },
          { value: null, label: "Verified profiles only", raw: 100, suffix: "%" },
          { value: "Faith-first", label: "No casual connections" },
          { value: "Lagos", label: "Launching here first" },
        ].map((s, i) => (
          <div key={i} className="stat">
            <strong>{s.raw ? <Counter end={s.raw} suffix={s.suffix} /> : s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      {/* ── PROBLEM ── */}
      <section className="problem">
        <motion.div
          className="section-inner"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div className="section-label" variants={fadeUp}>The Problem</motion.div>
          <motion.h2 className="section-title" variants={fadeUp}>
            Dating apps weren't built for you.
          </motion.h2>
          <motion.p className="section-sub" variants={fadeUp}>
            You've done the swiping. You've done the apps. And somewhere between the empty "hey" messages and people who don't know what they want, you wondered — <em>is this really it?</em>
          </motion.p>

          <motion.div className="pain-grid" variants={stagger}>
            {painPoints.map((p, i) => (
              <motion.div key={i} className="pain-card" variants={fadeUp}>
                <span className="pain-x">✗</span>
                <p>{p}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.p className="problem-close" variants={fadeUp}>
            You're not the problem. The environment is. <strong>We're building a better one.</strong>
          </motion.p>
        </motion.div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features" id="features">
        <motion.div
          className="section-inner"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div className="section-label" variants={fadeUp}>Why Yachdahv</motion.div>
          <motion.h2 className="section-title" variants={fadeUp}>Built different, on purpose.</motion.h2>

          <motion.div className="features-grid" variants={stagger}>
            {features.map((f, i) => (
              <motion.div
                key={i}
                className="feature-card"
                variants={fadeUp}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
              >
                <div className="feature-emoji">{f.emoji}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how" id="how">
        <motion.div
          className="section-inner"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div className="section-label" variants={fadeUp}>How It Works</motion.div>
          <motion.h2 className="section-title" variants={fadeUp}>A different kind of process.</motion.h2>

          <div className="steps">
            {steps.map((s, i) => (
              <motion.div key={i} className="step" variants={fadeUp}>
                <div className="step-num">{s.num}</div>
                <div className="step-body">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
                {i < steps.length - 1 && <div className="step-line" />}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="final-cta">
        <motion.div
          className="section-inner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-title">Lagos, this one is for us.</h2>
          <p className="section-sub">Once it's full, it's full.</p>
          <button className="btn-primary" onClick={() => setShowModal(true)}>
            Join the Waitlist →
          </button>
        </motion.div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-logo">Yachdahv</div>
        <p className="footer-tag">Trust First. Attraction Second.</p>
        <p className="footer-copy">© 2025 Yachdahv · Lagos, Nigeria · Built for intentional Christian singles</p>
      </footer>

    </div>
  );
}
