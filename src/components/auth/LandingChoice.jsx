import { Plus, Mail } from "lucide-react";
import Button from "../ui/Button";
import AuthShell from "./AuthShell";

const CARD_STYLE = {
  background: "#fff",
  borderRadius: "var(--rxl)",
  padding: "38px 34px 32px",
  width: "100%",
  maxWidth: 430,
  boxShadow: "var(--sh-xl)",
  position: "relative",
  zIndex: 1,
  border: "1px solid rgba(22,163,74,.08)"
};

const LOGO_ICON = {
  width: 52,
  height: 52,
  background: "linear-gradient(135deg,var(--g600),var(--g700))",
  borderRadius: 15,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto 12px",
  boxShadow: "0 4px 14px rgba(22,163,74,.3)"
};

export default function LandingChoice({ onCreateSchool, onSignIn }) {
  return (
    <AuthShell>
      <div className="ai" style={CARD_STYLE}>
        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <div style={{ ...LOGO_ICON, overflow: "hidden", padding: 0 }}>
            <img src="/logo.png" alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 15 }} />
          </div>
          <p style={{ fontSize: 23, fontWeight: 800, color: "var(--s900)", letterSpacing: "-.3px" }}>myFeesTracker</p>
          <p style={{ fontSize: 13, color: "var(--s400)", marginTop: 4 }}>What would you like to do?</p>
        </div>
        <Button
          variant="primary"
          style={{
            width: "100%",
            justifyContent: "center",
            padding: "13px 0",
            fontSize: 14.5,
            marginBottom: 10
          }}
          onClick={onCreateSchool}
        >
          <Plus size={17} /> Create a New School
        </Button>
        <Button
          variant="secondary"
          style={{
            width: "100%",
            justifyContent: "center",
            padding: "13px 0",
            fontSize: 14.5
          }}
          onClick={onSignIn}
        >
          <Mail size={17} /> Sign In to Existing School
        </Button>
      </div>
    </AuthShell>
  );
}
