import globalStyles from "../../styles/globals.css?raw";

export default function AuthShell({ children, headerRight }) {
  return (
    <div
      className="auth-shell"
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "var(--s50)",
        display: "flex",
        flexDirection: "column",
        fontFamily: "var(--font)",
      }}
    >
      <style>{globalStyles}</style>

      {/* Top bar */}
      <div style={{
        padding: "0 24px",
        height: 56,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid var(--s100)",
        background: "#fff",
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, overflow: "hidden", boxShadow: "0 2px 8px rgba(22,163,74,.15)" }}>
            <img src="/logo.png" alt="Logo" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <span style={{ fontSize: 16, fontWeight: 800, color: "var(--s900)", letterSpacing: "-.2px" }}>myFeesTracker</span>
        </div>
        {headerRight && <div>{headerRight}</div>}
      </div>

      {/* Content */}
      <div style={{
        flex: "1 1 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        padding: "40px 16px",
      }}>
        {children}
      </div>

      {/* Footer */}
      <div style={{
        padding: "20px 24px",
        textAlign: "center",
        flexShrink: 0,
        borderTop: "1px solid var(--s100)",
      }}>
        <p style={{
          color: "var(--s400)",
          fontSize: 12.5,
          fontWeight: 500,
          margin: 0,
        }}>
          © 2026 myFeesTracker by Geowise Media. All rights reserved.
        </p>
      </div>
    </div>
  );
}
