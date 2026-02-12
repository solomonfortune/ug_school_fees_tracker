import globalStyles from "../../styles/globals.css?raw";

export default function AuthShell({ children }) {
  return (
    <div
      className="auth-shell"
      style={{
        width: "100vw",
        background: "linear-gradient(145deg,var(--g50) 0%,var(--g100) 40%,var(--g200) 100%)",
        display: "flex",
        flexDirection: "column",
        fontFamily: "var(--font)",
        overflowX: "hidden"
      }}
    >
      <style>{globalStyles}</style>

      {/* Background blobs */}
      <div style={{
        position: "fixed",
        width: 340, height: 340,
        borderRadius: "50%",
        background: "radial-gradient(circle,rgba(22,163,74,.1) 0%,transparent 70%)",
        top: -120, right: -100,
        pointerEvents: "none",
        zIndex: 0
      }} />
      <div style={{
        position: "fixed",
        width: 220, height: 220,
        borderRadius: "50%",
        background: "radial-gradient(circle,rgba(74,222,128,.08) 0%,transparent 70%)",
        bottom: -80, left: -80,
        pointerEvents: "none",
        zIndex: 0
      }} />
      <div style={{
        position: "fixed",
        width: 140, height: 140,
        borderRadius: "50%",
        background: "radial-gradient(circle,rgba(22,163,74,.06) 0%,transparent 70%)",
        top: "60%", right: "15%",
        pointerEvents: "none",
        zIndex: 0
      }} />

      {/* Content */}
      <div style={{
        flex: "1 1 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        padding: "40px 16px",
        position: "relative",
        zIndex: 1
      }}>
        {children}
      </div>

      {/* Footer - dynamic: sits right after content, always at bottom minimum */}
      <div style={{
        width: "100%",
        background: "linear-gradient(135deg, var(--g800) 0%, var(--g900) 100%)",
        padding: "14px 20px",
        textAlign: "center",
        flexShrink: 0,
        position: "relative",
        zIndex: 1
      }}>
        <p style={{
          color: "#fff",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: 0.4,
          margin: 0
        }}>
          All rights reserved © Geowise Media 2026
        </p>
      </div>
    </div>
  );
}
