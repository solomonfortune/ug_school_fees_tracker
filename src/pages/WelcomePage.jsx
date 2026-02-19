import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronRight, BarChart3, CreditCard, FileText, Shield, Users, Clock, CheckCircle, X, ArrowUp, Mail, Phone } from "lucide-react";
import globalStyles from "../styles/globals.css?raw";

/* ── Scroll-reveal hook ── */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

export default function WelcomePage({ onGetStarted }) {
  const [pricingOpen, setPricingOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [navSolid, setNavSolid] = useState(false);

  // Scroll-reveal refs
  const [featRef, featVis] = useReveal(0.1);
  const [hlRef, hlVis] = useReveal(0.15);
  const [ctaRef, ctaVis] = useReveal(0.15);
  const [footRef, footVis] = useReveal(0.1);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
      setNavSolid(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const features = [
    { icon: BarChart3, title: "Real-time Tracking", desc: "Monitor student balances and payment history in real-time with our intuitive administrative dashboard." },
    { icon: CreditCard, title: "Seamless Payments", desc: "Record payments via Mobile Money, Cash, or Bank Transfer with instant digital receipts for every transaction." },
    { icon: FileText, title: "Automated Reports", desc: "One-click financial summaries and PDF export. Filter by class, term, or student for complete transparency." }
  ];

  const highlights = [
    { icon: Shield, text: "OTP Email Verification" },
    { icon: Users, text: "Multi-Admin Support" },
    { icon: Clock, text: "Instant Balance Updates" },
    { icon: CheckCircle, text: "Any School Type" }
  ];

  return (
    <div style={{ fontFamily: "var(--font)", background: "#fff", overflowX: "hidden" }}>
      <style>{globalStyles}</style>

      {/* ═══ NAVBAR ═══ */}
      <nav className={`lp-nav ${navSolid ? "lp-nav-solid" : ""}`}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="lp-nav-logo" style={{ width: 36, height: 36, borderRadius: 10, overflow: "hidden", boxShadow: "0 2px 8px rgba(22,163,74,.2)" }}>
            <img src="/logo.png" alt="Logo" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <span style={{ fontSize: 18, fontWeight: 800, color: "var(--s900)", letterSpacing: "-.3px" }}>myFeesTracker</span>
        </div>
        <div className="lp-nav-links">
          <button onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })} className="lp-nav-btn">Features</button>
          <button onClick={() => setPricingOpen(true)} className="lp-nav-btn">Pricing</button>
          <div style={{ width: 1, height: 24, background: "var(--s200)", margin: "0 8px" }} />
          <button onClick={onGetStarted} className="lp-nav-btn" style={{ color: "var(--g700)", fontWeight: 600 }}>Sign In</button>
          <button onClick={onGetStarted} className="lp-cta-sm">Get Started</button>
        </div>
        <button className="lp-hamburger" onClick={() => setMobileMenu(!mobileMenu)}>
          <div /><div /><div style={{ width: 16 }} />
        </button>
      </nav>

      {/* ═══ MOBILE MENU ═══ */}
      {mobileMenu && (
        <div className="lp-mobile-overlay" style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,.4)" }} onClick={() => setMobileMenu(false)}>
          <div className="lp-mobile-menu" style={{ background: "#fff", padding: "20px 24px" }} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 16, fontWeight: 700 }}>Menu</span>
              <button onClick={() => setMobileMenu(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={20} /></button>
            </div>
            {["Features", "Pricing"].map(t => (
              <button key={t} onClick={() => { setMobileMenu(false); if (t === "Pricing") setPricingOpen(true); else if (t === "About") window.open("https://geowisemedia.com/", "_blank"); else document.getElementById(t.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); }} style={{ background: "none", border: "none", display: "block", width: "100%", textAlign: "left", padding: "12px 0", fontSize: 15, fontWeight: 500, color: "var(--s700)", cursor: "pointer", borderBottom: "1px solid var(--s100)", fontFamily: "var(--font)" }}>{t}</button>
            ))}
            <button onClick={() => { setMobileMenu(false); onGetStarted(); }} style={{ background: "var(--g600)", color: "#fff", border: "none", fontSize: 15, fontWeight: 600, cursor: "pointer", padding: "14px 0", borderRadius: 12, marginTop: 12, width: "100%", fontFamily: "var(--font)" }}>Get Started</button>
          </div>
        </div>
      )}

      {/* ═══ HERO ═══ */}
      <section className="lp-hero">
        <div className="lp-hero-text" style={{ flex: "1 1 400px", minWidth: 280 }}>
          <div className="lp-badge" style={{ display: "inline-block", background: "var(--g50)", border: "1px solid var(--g200)", borderRadius: 20, padding: "6px 16px", marginBottom: 24 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "var(--g700)", letterSpacing: ".5px", textTransform: "uppercase" }}>School Fees Records Management</span>
          </div>
          <h1 className="lp-hero-title" style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 900, lineHeight: 1.08, color: "var(--s900)", letterSpacing: "-1.5px", marginBottom: 20 }}>
            Simplify School Fee Management with{" "}
            <span className="lp-gradient-text">myFeesTracker</span>
          </h1>
          <p className="lp-hero-desc" style={{ fontSize: "clamp(15px, 1.8vw, 18px)", color: "var(--s500)", lineHeight: 1.7, marginBottom: 32, maxWidth: 480 }}>
            The all-in-one platform for tracking collections, processing payments, and generating financial reports with ease. Modernize your bursary and give parents peace of mind.
          </p>
          <div className="lp-hero-buttons" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button onClick={onGetStarted} className="lp-btn-hero bp" style={{ background: "var(--g600)", color: "#fff", border: "none", fontSize: 15, fontWeight: 700, cursor: "pointer", padding: "14px 28px", borderRadius: 12, fontFamily: "var(--font)", boxShadow: "0 4px 16px rgba(22,163,74,.35)", display: "flex", alignItems: "center", gap: 8 }}>Start Free Trial</button>
          </div>
        </div>

        {/* Dashboard mockup with parallax-like offset */}
        <div className="lp-hero-visual" style={{ flex: "1 1 400px", minWidth: 280, transform: `translateY(${scrollY * -0.04}px)` }}>
          <div className="lp-mockup" style={{ background: "linear-gradient(135deg, var(--g50) 0%, #fff 100%)", borderRadius: 20, border: "1px solid var(--s100)", padding: 20, boxShadow: "0 20px 60px rgba(0,0,0,.08)" }}>
            <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
              <div className="lp-dot" style={{ width: 12, height: 12, borderRadius: "50%", background: "#ef4444" }} />
              <div className="lp-dot" style={{ width: 12, height: 12, borderRadius: "50%", background: "#f59e0b" }} />
              <div className="lp-dot" style={{ width: 12, height: 12, borderRadius: "50%", background: "#22c55e" }} />
            </div>
            <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid var(--s100)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div>
                  <p style={{ fontSize: 11, color: "var(--s400)", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".5px" }}>Total Collected</p>
                  <p className="lp-counter" style={{ fontSize: 28, fontWeight: 800, color: "var(--g700)" }}>UGX 51.7M</p>
                </div>
                <div className="lp-icon-pulse" style={{ width: 48, height: 48, borderRadius: 12, background: "var(--g50)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BarChart3 size={24} color="var(--g600)" />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                {[{ label: "Students", val: "342" }, { label: "Paid", val: "78%" }, { label: "Pending", val: "22%" }].map((s, i) => (
                  <div key={i} className="lp-mockup-stat" style={{ background: "var(--s50)", borderRadius: 10, padding: "12px 10px", textAlign: "center" }}>
                    <p style={{ fontSize: 10, color: "var(--s400)", fontWeight: 600 }}>{s.label}</p>
                    <p style={{ fontSize: 18, fontWeight: 800, color: "var(--s800)", marginTop: 2 }}>{s.val}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section id="features" ref={featRef} style={{ background: "var(--s50)", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className={`lp-section-header ${featVis ? "lp-visible" : "lp-hidden"}`} style={{ textAlign: "center", marginBottom: 56 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "var(--g600)", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 12 }}>Built for Efficiency</p>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 38px)", fontWeight: 900, color: "var(--s900)", letterSpacing: "-.5px", marginBottom: 16 }}>Everything you need to manage school finances</h2>
            <p style={{ fontSize: 16, color: "var(--s500)", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>Stop chasing paper receipts and manual spreadsheets. Our platform automates the tedious work so you can focus on education.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {features.map((f, i) => (
              <div key={i} className={`lp-feature-card ${featVis ? "lp-visible" : "lp-hidden"}`} style={{ background: "#fff", borderRadius: 16, padding: "32px 28px", border: "1px solid var(--s100)", cursor: "default", transitionDelay: `${i * 0.15}s` }}>
                <div className="lp-feature-icon" style={{ width: 50, height: 50, borderRadius: 14, background: "var(--g50)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <f.icon size={24} color="var(--g600)" />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--s900)", marginBottom: 10 }}>{f.title}</h3>
                <p style={{ fontSize: 14.5, color: "var(--s500)", lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ HIGHLIGHTS ═══ */}
      <section ref={hlRef} style={{ padding: "60px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
          {highlights.map((h, i) => (
            <div key={i} className={`lp-highlight ${hlVis ? "lp-visible" : "lp-hidden"}`} style={{ display: "flex", alignItems: "center", gap: 14, padding: "20px 18px", borderRadius: 14, border: "1px solid var(--s100)", background: "#fff", transitionDelay: `${i * 0.12}s` }}>
              <div className="lp-highlight-icon" style={{ width: 42, height: 42, borderRadius: 12, background: "var(--g50)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <h.icon size={20} color="var(--g600)" />
              </div>
              <span style={{ fontSize: 14.5, fontWeight: 600, color: "var(--s800)" }}>{h.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section id="about" ref={ctaRef} style={{ padding: "40px 24px 80px", maxWidth: 1200, margin: "0 auto" }}>
        <div className={`lp-cta-section ${ctaVis ? "lp-visible" : "lp-hidden"}`} style={{ background: "linear-gradient(135deg, var(--g700) 0%, var(--g600) 50%, var(--g500) 100%)", borderRadius: 24, padding: "60px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div className="lp-orb lp-orb-1" style={{ top: -60, right: -60, width: 200, height: 200, background: "rgba(255,255,255,.06)" }} />
          <div className="lp-orb lp-orb-2" style={{ bottom: -40, left: -40, width: 150, height: 150, background: "rgba(255,255,255,.04)" }} />
          <h2 style={{ fontSize: "clamp(24px, 3.5vw, 36px)", fontWeight: 900, color: "#fff", marginBottom: 16, position: "relative" }}>Ready to transform your school's billing?</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,.8)", maxWidth: 480, margin: "0 auto 32px", lineHeight: 1.7, position: "relative" }}>Join hundreds of schools across the country simplifying their fee collection process today. No hidden costs.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
            <button onClick={onGetStarted} className="lp-cta-btn" style={{ background: "#fff", color: "var(--g700)", border: "none", fontSize: 15, fontWeight: 700, cursor: "pointer", padding: "14px 28px", borderRadius: 12, fontFamily: "var(--font)", boxShadow: "0 4px 16px rgba(0,0,0,.15)" }}>Get Started Now</button>
            <button onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })} style={{ background: "transparent", color: "#fff", border: "none", fontSize: 15, fontWeight: 600, cursor: "pointer", padding: "14px 20px", fontFamily: "var(--font)", textDecoration: "underline", textUnderlineOffset: 3, transition: "all .3s" }}>Learn more →</button>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer ref={footRef} style={{ borderTop: "1px solid var(--s100)", padding: "48px 24px 24px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className={`lp-footer-grid ${footVis ? "lp-visible" : "lp-hidden"}`}>
            <div style={{ minWidth: 180 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, overflow: "hidden" }}>
                  <img src="/logo.png" alt="Logo" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <span style={{ fontSize: 16, fontWeight: 800, color: "var(--s900)" }}>myFeesTracker</span>
              </div>
              <p style={{ fontSize: 13, color: "var(--s500)", lineHeight: 1.6 }}>The most reliable platform for modern school financial management. Trusted by educators worldwide.</p>
            </div>
            {[
              { title: "Product", items: ["Features", "Pricing"] },
              { title: "Support", items: ["Help Center", "Contact"] },
              { title: "Company", items: ["About Us", "Privacy Policy"] }
            ].map((col, ci) => (
              <div key={ci}>
                <p style={{ fontSize: 12, fontWeight: 700, color: "var(--s900)", letterSpacing: ".5px", textTransform: "uppercase", marginBottom: 14 }}>{col.title}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {col.items.map((item, ii) => (
                    <button key={ii} className="lp-footer-link" onClick={() => {
                      if (item === "Features") document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
                      else if (item === "About Us") window.open("https://geowisemedia.com/", "_blank");
                      else if (item === "Help Center") window.open("mailto:info@geowisemedia.com?subject=myFeesTracker%20Support%20Request&body=Hello%20Geowise%20Media%20Team%2C%0A%0AI%20need%20help%20with%20myFeesTracker.%0A%0ASchool%20Name%3A%20%0AIssue%3A%20%0A%0AThank%20you.", "_blank");
                      else if (item === "Contact") window.open("tel:+256200909909");
                      else if (item === "Privacy Policy") setPrivacyOpen(true);
                      else if (item === "Terms of Service") setPricingOpen(true);
                      else setPricingOpen(true);
                    }} style={{ background: "none", border: "none", color: "var(--s500)", fontSize: 13.5, cursor: "pointer", textAlign: "left", padding: 0, fontFamily: "var(--font)", display: "inline-block" }}>{item}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid var(--s100)", paddingTop: 20, textAlign: "center" }}>
            <p style={{ fontSize: 12.5, color: "var(--s400)" }}>© 2026 myFeesTracker by Geowise Media. All rights reserved. Built with precision for the modern school.</p>
          </div>
        </div>
      </footer>

      {/* ═══ SCROLL TO TOP ═══ */}
      <button
        onClick={scrollTop}
        className="lp-scroll-top"
        style={{
          position: "fixed",
          bottom: 28,
          right: 28,
          width: 44,
          height: 44,
          borderRadius: 12,
          background: "var(--g600)",
          color: "#fff",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 16px rgba(22,163,74,.35)",
          zIndex: 90,
          opacity: scrollY > 400 ? 1 : 0,
          transform: scrollY > 400 ? "translateY(0) scale(1)" : "translateY(16px) scale(0.8)",
          transition: "all .35s cubic-bezier(.22,1,.36,1)",
          pointerEvents: scrollY > 400 ? "auto" : "none",
        }}
      >
        <ArrowUp size={20} />
      </button>

      {/* ═══ PRICING MODAL ═══ */}
      {pricingOpen && (
        <div className="lp-modal-overlay" style={{ position: "fixed", inset: 0, zIndex: 300, background: "rgba(0,0,0,.5)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={() => setPricingOpen(false)}>
          <div className="lp-modal-card" style={{ background: "#fff", borderRadius: 20, padding: "40px 36px", maxWidth: 420, width: "100%", textAlign: "center", position: "relative" }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setPricingOpen(false)} style={{ position: "absolute", top: 16, right: 16, background: "var(--s50)", border: "none", borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all .2s" }}><X size={16} /></button>
            <div className="lp-modal-icon" style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--g50)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <Clock size={30} color="var(--g600)" />
            </div>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: "var(--s900)", marginBottom: 10 }}>Feature Yet to Come</h3>
            <p style={{ fontSize: 14.5, color: "var(--s500)", lineHeight: 1.7 }}>We're working hard on this feature. It will be available soon. Stay tuned for updates!</p>
            <button onClick={() => setPricingOpen(false)} className="lp-btn-hero" style={{ marginTop: 24, background: "var(--g600)", color: "#fff", border: "none", fontSize: 14, fontWeight: 600, cursor: "pointer", padding: "12px 32px", borderRadius: 10, fontFamily: "var(--font)", boxShadow: "0 2px 8px rgba(22,163,74,.3)" }}>Got it</button>
          </div>
        </div>
      )}

      {/* ═══ PRIVACY POLICY MODAL ═══ */}
      {privacyOpen && (
        <div className="lp-modal-overlay" style={{ position: "fixed", inset: 0, zIndex: 300, background: "rgba(10,15,20,.6)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={() => setPrivacyOpen(false)}>
          <div className="lp-modal-card" style={{ background: "#fff", borderRadius: 24, maxWidth: 640, width: "100%", maxHeight: "88vh", position: "relative", textAlign: "left", display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 25px 60px rgba(0,0,0,.2), 0 0 0 1px rgba(0,0,0,.04)" }} onClick={e => e.stopPropagation()}>
            
            {/* Fixed Header */}
            <div style={{ padding: "24px 30px 20px", borderBottom: "1px solid var(--s100)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg, var(--g600), var(--g700))", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(22,163,74,.25)" }}>
                  <Shield size={22} color="#fff" />
                </div>
                <div>
                  <p style={{ fontSize: 18, fontWeight: 800, color: "var(--s900)", letterSpacing: -0.3 }}>Privacy Policy</p>
                  <p style={{ fontSize: 11.5, color: "var(--s400)", marginTop: 2 }}>Last updated: February 2026</p>
                </div>
              </div>
              <button onClick={() => setPrivacyOpen(false)} style={{ background: "var(--s50)", border: "1px solid var(--s100)", borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all .2s", flexShrink: 0 }} onMouseEnter={e => { e.currentTarget.style.background = "var(--s100)"; }} onMouseLeave={e => { e.currentTarget.style.background = "var(--s50)"; }}>
                <X size={16} color="var(--s500)" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="pp-scroll-area" style={{ flex: 1, overflowY: "auto", padding: "24px 30px 28px", fontSize: 13.5, color: "var(--s600)", lineHeight: 1.85 }}>
              
              {/* Intro card */}
              <div style={{ background: "linear-gradient(135deg, var(--g50), #f0fdf8)", border: "1px solid var(--g100)", borderRadius: 14, padding: "16px 18px", marginBottom: 24, fontSize: 13.5, color: "var(--s700)", lineHeight: 1.8 }}>
                Geowise Media ("we", "us", "our") operates the myFeesTracker platform. This Privacy Policy explains how we collect, use, store, and protect your information when you use our school fees management service.
              </div>

              {/* Section 1 */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--b50)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "var(--b500)" }}>1</span>
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "var(--s900)" }}>Information We Collect</p>
                </div>
                <div style={{ paddingLeft: 38, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ padding: "10px 14px", background: "var(--s50)", borderRadius: 10, borderLeft: "3px solid var(--g400)" }}>
                    <strong style={{ color: "var(--s800)", fontSize: 12.5 }}>School Information</strong>
                    <p style={{ marginTop: 3, fontSize: 12.5 }}>School name, school type (primary or secondary), and class/term structure configured during registration.</p>
                  </div>
                  <div style={{ padding: "10px 14px", background: "var(--s50)", borderRadius: 10, borderLeft: "3px solid var(--g400)" }}>
                    <strong style={{ color: "var(--s800)", fontSize: 12.5 }}>Administrator Information</strong>
                    <p style={{ marginTop: 3, fontSize: 12.5 }}>Up to two administrator email addresses and encrypted passwords registered per school account. These are the only individuals who can access your school's data.</p>
                  </div>
                  <div style={{ padding: "10px 14px", background: "var(--s50)", borderRadius: 10, borderLeft: "3px solid var(--g400)" }}>
                    <strong style={{ color: "var(--s800)", fontSize: 12.5 }}>Student Records</strong>
                    <p style={{ marginTop: 3, fontSize: 12.5 }}>Student names, classes, academic years, terms, and fee obligations as entered by your school's administrators.</p>
                  </div>
                  <div style={{ padding: "10px 14px", background: "var(--s50)", borderRadius: 10, borderLeft: "3px solid var(--g400)" }}>
                    <strong style={{ color: "var(--s800)", fontSize: 12.5 }}>Payment Records</strong>
                    <p style={{ marginTop: 3, fontSize: 12.5 }}>Payment amounts, payment methods (Mobile Money, Cash, Bank Transfer, Cheque), receipt numbers, dates, and associated student information.</p>
                  </div>
                  <div style={{ padding: "10px 14px", background: "var(--s50)", borderRadius: 10, borderLeft: "3px solid var(--g400)" }}>
                    <strong style={{ color: "var(--s800)", fontSize: 12.5 }}>Usage Data</strong>
                    <p style={{ marginTop: 3, fontSize: 12.5 }}>We may collect basic usage data such as login times and feature usage to improve our service.</p>
                  </div>
                </div>
              </div>

              {/* Section 2 */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--b50)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "var(--b500)" }}>2</span>
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "var(--s900)" }}>How We Use Your Information</p>
                </div>
                <div style={{ paddingLeft: 38 }}>
                  <p style={{ marginBottom: 10 }}>We use the information collected to:</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {["Provide and maintain the myFeesTracker service", "Enable fee tracking, payment recording, and report generation", "Send email verification codes for account security", "Generate PDF receipts and financial reports", "Improve and develop new features for the platform"].map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--g500)", flexShrink: 0, marginTop: 7 }} />
                        <span style={{ fontSize: 13 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Section 3 */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--b50)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "var(--b500)" }}>3</span>
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "var(--s900)" }}>Data Storage & Security</p>
                </div>
                <div style={{ paddingLeft: 38, display: "flex", flexDirection: "column", gap: 8 }}>
                  <p>Your data is stored securely on Google Firebase infrastructure, which provides enterprise-grade security including encryption at rest and in transit.</p>
                  <p>Access to each school's data is strictly limited to the registered administrator email addresses. No other users can view, edit, or access your school's records.</p>
                  <p>Passwords are securely hashed by Firebase Authentication and are never stored in plain text. We do not have access to your passwords.</p>
                </div>
              </div>

              {/* Section 4 */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--b50)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "var(--b500)" }}>4</span>
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "var(--s900)" }}>Data Sharing</p>
                </div>
                <div style={{ paddingLeft: 38 }}>
                  <div style={{ background: "var(--g50)", border: "1px solid var(--g100)", borderRadius: 10, padding: "12px 14px", marginBottom: 8 }}>
                    <p>We do <strong style={{ color: "var(--g800)" }}>not</strong> sell, trade, rent, or share your personal information or school data with any third parties.</p>
                  </div>
                  <p>We may disclose information only if required by law or to protect the rights, property, or safety of Geowise Media, our users, or others.</p>
                </div>
              </div>

              {/* Section 5 */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--b50)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "var(--b500)" }}>5</span>
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "var(--s900)" }}>Data Retention</p>
                </div>
                <div style={{ paddingLeft: 38, display: "flex", flexDirection: "column", gap: 8 }}>
                  <p>Your school's data is retained for as long as your account is active. If you wish to delete your school account and all associated data, you may do so through the Settings page within the application.</p>
                  <p>Upon account deletion, all school data including student records, payment history, and administrator information is permanently removed from our servers.</p>
                </div>
              </div>

              {/* Section 6 */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--b50)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "var(--b500)" }}>6</span>
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "var(--s900)" }}>Your Rights</p>
                </div>
                <div style={{ paddingLeft: 38 }}>
                  <p style={{ marginBottom: 10 }}>As a school administrator, you have the right to:</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {["Access all data stored about your school at any time through the dashboard", "Edit or correct any student or payment records", "Export your data as PDF reports", "Delete your school account and all associated data"].map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--g500)", flexShrink: 0, marginTop: 7 }} />
                        <span style={{ fontSize: 13 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Section 7 */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--b50)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "var(--b500)" }}>7</span>
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "var(--s900)" }}>Children's Privacy</p>
                </div>
                <div style={{ paddingLeft: 38 }}>
                  <p>myFeesTracker is designed for use by school administrators, not students. While the platform stores student names and fee information as entered by administrators, it does not directly collect information from children or allow student access.</p>
                </div>
              </div>

              {/* Section 8 */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--b50)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "var(--b500)" }}>8</span>
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "var(--s900)" }}>Changes to This Policy</p>
                </div>
                <div style={{ paddingLeft: 38 }}>
                  <p>We may update this Privacy Policy from time to time. Any changes will be reflected on this page with an updated revision date. Continued use of the platform after changes constitutes acceptance of the updated policy.</p>
                </div>
              </div>

              {/* Section 9 - Contact */}
              <div style={{ marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--b50)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "var(--b500)" }}>9</span>
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "var(--s900)" }}>Contact Us</p>
                </div>
                <div style={{ paddingLeft: 38 }}>
                  <p style={{ marginBottom: 12 }}>If you have any questions or concerns about this Privacy Policy or how your data is handled, please contact us:</p>
                  <div style={{ background: "linear-gradient(135deg, var(--s50), #fff)", border: "1px solid var(--s200)", borderRadius: 14, padding: "18px 20px", display: "flex", flexDirection: "column", gap: 8 }}>
                    <p style={{ fontWeight: 700, color: "var(--s900)", fontSize: 14 }}>Geowise Media</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Mail size={14} color="var(--g600)" />
                      <a href="mailto:info@geowisemedia.com" style={{ color: "var(--g600)", textDecoration: "none", fontSize: 13, fontWeight: 500 }}>info@geowisemedia.com</a>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Phone size={14} color="var(--g600)" />
                      <a href="tel:+256200909909" style={{ color: "var(--g600)", textDecoration: "none", fontSize: 13, fontWeight: 500 }}>+256 200 909 909</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Fixed Footer */}
            <div style={{ padding: "16px 30px 20px", borderTop: "1px solid var(--s100)", flexShrink: 0 }}>
              <button onClick={() => setPrivacyOpen(false)} style={{ width: "100%", background: "linear-gradient(135deg, var(--g600), var(--g700))", color: "#fff", border: "none", fontSize: 14, fontWeight: 600, cursor: "pointer", padding: "13px 32px", borderRadius: 12, fontFamily: "var(--font)", boxShadow: "0 4px 14px rgba(22,163,74,.3)", transition: "all .2s" }} onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(22,163,74,.4)"; }} onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 14px rgba(22,163,74,.3)"; }}>I Understand</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
