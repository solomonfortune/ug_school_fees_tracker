import globalStyles from "../../styles/globals.css?raw";

export default function AuthShell({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        height: "100vh",
        background: "linear-gradient(145deg,var(--g50) 0%,var(--g100) 40%,var(--g200) 100%)",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        fontFamily: "var(--font)",
        overflow: "hidden"
      }}
    >
      <style>{globalStyles}</style>
      <div
        className="blob"
        style={{
          position: "absolute",
          width: 340,
          height: 340,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(22,163,74,.1) 0%,transparent 70%)",
          top: -120,
          right: -100,
          pointerEvents: "none"
        }}
      />
      <div
        className="blob blob-2"
        style={{
          position: "absolute",
          width: 220,
          height: 220,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(74,222,128,.08) 0%,transparent 70%)",
          bottom: -80,
          left: -80,
          pointerEvents: "none"
        }}
      />
      <div
        className="blob blob-3"
        style={{
          position: "absolute",
          width: 140,
          height: 140,
          borderRadius: "50%",
          background: "radial-gradient(circle,rgba(22,163,74,.06) 0%,transparent 70%)",
          top: "60%",
          right: "15%",
          pointerEvents: "none"
        }}
      />
      <div style={{ 
        flex: 1, 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        width: "100%", 
        padding: window.innerWidth <= 768 ? "20px 16px" : "20px",
        minHeight: 0
      }}>
        {children}
      </div>
      {/* Sticky Footer - always visible at bottom */}
      <div
        style={{
          width: "100%",
          background: "linear-gradient(135deg, var(--g800) 0%, var(--g900) 100%)",
          padding: window.innerWidth <= 768 ? "12px 16px" : "14px 20px",
          textAlign: "center",
          boxShadow: "0 -2px 10px rgba(0, 0, 0, 0.08)",
          marginTop: "auto"
        }}
      >
        <p
          style={{
            color: "#fff",
            fontSize: window.innerWidth <= 768 ? 10 : 12,
            fontWeight: 700,
            letterSpacing: 0.4,
            margin: 0
          }}
        >
          All rights reserved © Geowise Media 2026
        </p>
      </div>
    </div>
  );
}