import { LayoutDashboard, Users, CreditCard, BarChart3, Settings, LogOut, GraduationCap } from "lucide-react";
import Avatar from "../ui/Avatar";

export default function Sidebar({ page, onPageChange, school, currentEmail, onSignOut }) {
  const nav = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "students", label: "Students", icon: Users },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings }
  ];

  return (
    <div
      style={{
        width: 234,
        background: "#fff",
        borderRight: "1px solid var(--s200)",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        height: "100vh",
        overflow: "hidden"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 11, padding: "22px 18px 18px", borderBottom: "1px solid var(--s100)" }}>
        <div
          style={{
            width: 40,
            height: 40,
            background: "linear-gradient(135deg,var(--g600),var(--g700))",
            borderRadius: 11,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 3px 10px rgba(22,163,74,.25)"
          }}
        >
          <GraduationCap size={21} color="#fff" />
        </div>
        <div>
          <p style={{ fontSize: 14.5, fontWeight: 700, color: "var(--s900)", lineHeight: 1.2, letterSpacing: "-.2px" }}>myFeesTracker</p>
          <p style={{ fontSize: 10.5, color: "var(--s400)", marginTop: 1 }}>{school.displayName}</p>
        </div>
      </div>

      <nav style={{ flex: 1, padding: "12px 10px", overflowY: "auto" }}>
        {nav.map((item) => {
          const active = page === item.id;
          return (
            <button
              key={item.id}
              className="nb"
              onClick={() => onPageChange(item.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 11,
                padding: "10px 14px",
                borderRadius: 9,
                color: active ? "var(--g700)" : "var(--s500)",
                background: active ? "var(--g50)" : "transparent",
                fontSize: 13.5,
                fontWeight: active ? 600 : 500,
                cursor: "pointer",
                border: "none",
                width: "100%",
                textAlign: "left",
                position: "relative",
                transition: "all .2s cubic-bezier(.4,0,.2,1)",
                marginBottom: 2
              }}
            >
              {active && (
                <div style={{ position: "absolute", left: 0, top: 7, bottom: 7, width: 3, background: "var(--g600)", borderRadius: "0 3px 3px 0" }} />
              )}
              <item.icon size={17} style={{ flexShrink: 0 }} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div style={{ padding: "14px 10px 10px", borderTop: "1px solid var(--s100)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 9, background: "var(--s50)", border: "1px solid var(--s100)" }}>
          <Avatar size={32} letter={currentEmail?.[0]?.toUpperCase() || "U"} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 11.5, fontWeight: 600, color: "var(--s900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{currentEmail}</p>
            <p style={{ fontSize: 10, color: "var(--s400)", marginTop: 1 }}>{school.displayName}</p>
          </div>
        </div>
        <button
          className="bg"
          onClick={onSignOut}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            width: "100%",
            justifyContent: "flex-start",
            marginTop: 8,
            color: "var(--s500)",
            padding: "8px 12px",
            borderRadius: 9,
            background: "transparent",
            border: "none",
            cursor: "pointer",
            fontSize: 13,
            fontWeight: 500,
            transition: "all .2s",
            fontFamily: "var(--font)"
          }}
        >
          <LogOut size={15} /> Sign Out
        </button>
        <p style={{ fontSize: 9.5, color: "var(--s400)", letterSpacing: 0.2, textAlign: "center", marginTop: 10 }}>© Geowise Media 2026</p>
      </div>
    </div>
  );
}
