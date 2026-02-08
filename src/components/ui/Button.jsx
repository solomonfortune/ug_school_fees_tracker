export default function Button({ variant = "primary", children, style = {}, ...rest }) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    padding: "9px 18px",
    borderRadius: 9,
    fontSize: 13.5,
    fontWeight: 600,
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all var(--tr)",
    border: "none",
    fontFamily: "var(--font)"
  };

  const variants = {
    primary: {
      background: "var(--g600)",
      color: "#fff",
      boxShadow: "0 3px 12px rgba(22,163,74,.28)"
    },
    secondary: {
      background: "#fff",
      color: "var(--s600)",
      border: "1.5px solid var(--s200)",
      boxShadow: "var(--sh-sm)"
    },
    ghost: {
      background: "transparent",
      color: "var(--s500)"
    },
    danger: {
      background: "var(--r50)",
      color: "var(--r500)"
    },
    red: {
      background: "var(--r500)",
      color: "#fff",
      boxShadow: "0 3px 10px rgba(239,68,68,.28)"
    }
  };

  const classMap = {
    primary: "bp",
    secondary: "bs",
    ghost: "bg",
    danger: "bd",
    red: "br"
  };

  return (
    <button
      className={classMap[variant]}
      style={{ ...base, ...variants[variant], ...style }}
      {...rest}
    >
      {children}
    </button>
  );
}
