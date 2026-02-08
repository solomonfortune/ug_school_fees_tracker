import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

export default function OTPTimer({ seconds, onExpire }) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => {
    setRemaining(seconds);
    const interval = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(interval);
          onExpire?.();
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const minutes = String(Math.floor(remaining / 60)).padStart(2, "0");
  const secs = String(remaining % 60).padStart(2, "0");
  const percentage = (remaining / seconds) * 100;
  const color = percentage > 50 ? "var(--g600)" : percentage > 20 ? "var(--a500)" : "var(--r500)";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "center", marginBottom: 6 }}>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          background: "var(--s100)",
          borderRadius: 20,
          padding: "5px 12px",
          fontSize: 12,
          color: "var(--s500)",
          fontWeight: 600,
          border: "1px solid var(--s200)"
        }}
      >
        <Clock size={12} style={{ color }} />
        <span style={{ color, fontFamily: "var(--mono)" }}>
          {minutes}:{secs}
        </span>{" "}
        remaining
      </span>
      <div style={{ width: 80, height: 4, background: "var(--s200)", borderRadius: 2, overflow: "hidden" }}>
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            background: color,
            borderRadius: 2,
            transition: "width 1s linear, background .4s"
          }}
        />
      </div>
    </div>
  );
}
