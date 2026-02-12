import { useState, useEffect } from "react";
import { GraduationCap, ChevronRight, ChevronLeft, Sparkles } from "lucide-react";
import globalStyles from "../styles/globals.css?raw";
import { SLIDES } from "../utils/constants";

export default function WelcomePage({ onGetStarted }) {
  const [idx, setIdx] = useState(0);
  const [fade, setFade] = useState(true);
  const slide = SLIDES[idx];

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % SLIDES.length);
        setFade(true);
      }, 350);
    }, 5800);
    return () => clearInterval(timer);
  }, []);

  const goTo = (i) => {
    setFade(false);
    setTimeout(() => {
      setIdx(i);
      setFade(true);
    }, 350);
  };

  const pills = [
    ["✓ Any School", "✓ OTP Security", "✓ PDF Reports"],
    ["✓ Add / Edit / Delete", "✓ Search, Filter", "✓ Class Management"],
    ["✓ Auto Receipts", "✓ Balance Updates", "✓ Multi-method"],
    ["✓ Live Filtering", "✓ PDF Export", "✓ Print Ready"]
  ];

  return (
    <div className="welcome-page">
      <style>{globalStyles}</style>
      
      {/* MAIN CONTENT */}
      <div className="welcome-main">
        {/* LEFT PANEL */}
        <div className="welcome-left">
          <div 
            className="welcome-left-bg"
            style={{ 
              background: slide.bg, 
              opacity: fade ? 1 : 0, 
              transform: fade ? "scale(1)" : "scale(1.05)" 
            }} 
          />
          <div className="welcome-left-overlay" />
          <div className="welcome-left-pattern" />
          
          {/* Logo */}
            <div className="welcome-logo">
              <div className="welcome-logo-icon" style={{ overflow: 'hidden' }}>
                <img src="/logo.png" alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="welcome-logo-text">
                <h2>myFeesTracker</h2>
                <p>School Fees Records Management</p>
              </div>
            </div>
          
          {/* Center Graphic */}
            <div className="welcome-center-graphic">
              <div className="welcome-graphic-circle">
                <div className="welcome-graphic-inner" style={{ overflow: 'hidden', padding: 0 }}>
                  <img src="/logo.png" alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                </div>
              </div>
            </div>
          
          {/* Slide Dots */}
          <div className="welcome-dots">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`welcome-dot ${i === idx ? 'active' : 'inactive'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="welcome-right">
          <div 
            className="welcome-content"
            style={{ 
              opacity: fade ? 1 : 0, 
              transform: fade ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.5s ease, transform 0.5s ease"
            }}
          >
            <div className="welcome-tag">
              <div className="welcome-tag-dot" />
              <span>{slide.tag}</span>
            </div>
            
            <h1 className="welcome-title">{slide.title}</h1>
            <p className="welcome-subtitle">{slide.subtitle}</p>
            <p className="welcome-desc">{slide.desc}</p>
            
            <div className="welcome-pills">
              {pills[idx].map((p, i) => (
                <span key={i} className="welcome-pill">{p}</span>
              ))}
            </div>
            
            <div className="welcome-actions">
              <button onClick={onGetStarted} className="welcome-btn-primary">
                Get Started <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="welcome-bottom-row">
            <div className="welcome-actions-inline">
              <button
                onClick={() => goTo((idx - 1 + SLIDES.length) % SLIDES.length)}
                className="welcome-btn-nav"
                aria-label="Previous slide"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => goTo((idx + 1) % SLIDES.length)}
                className="welcome-btn-nav"
                aria-label="Next slide"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="welcome-counter">
              <span>{String(idx + 1).padStart(2, "0")}</span> / {String(SLIDES.length).padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>
      
      {/* STEADY FOOTER */}
      <div className="welcome-footer">
        <div className="site-footer">
          <p>All rights reserved © Geowise Media 2026</p>
        </div>
      </div>
    </div>
  );
}