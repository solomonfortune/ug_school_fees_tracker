export default function OTPInput({ value, onChange, length = 6 }) {
  if (!OTPInput._refs) OTPInput._refs = {};
  if (!OTPInput._refs[length]) OTPInput._refs[length] = { current: Array(length).fill(null) };

  const refs = OTPInput._refs[length].current;
  const digits = value
    .split("")
    .concat(Array(length).fill(""))
    .slice(0, length);

  return (
    <div style={{ display: "flex", gap: 9, justifyContent: "center", marginBottom: 18 }}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs[i] = el;
          }}
          className={`otp-box${d ? " filled" : ""}`}
          style={{
            width: 48,
            height: 56,
            borderRadius: 12,
            border: "2px solid var(--s200)",
            fontSize: 24,
            fontWeight: 700,
            textAlign: "center",
            color: "var(--s800)",
            outline: "none",
            fontFamily: "var(--mono)",
            background: "var(--s50)",
            transition: "all .2s cubic-bezier(.4,0,.2,1)",
            cursor: "pointer"
          }}
          maxLength={1}
          value={d}
          autoComplete="off"
          inputMode="numeric"
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "");
            const arr = value
              .split("")
              .concat(Array(length).fill(""))
              .slice(0, length);
            arr[i] = v;
            onChange(arr.join("").slice(0, length));
            if (v && i < length - 1) setTimeout(() => refs[i + 1]?.focus(), 0);
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace") {
              e.preventDefault();
              const arr = value
                .split("")
                .concat(Array(length).fill(""))
                .slice(0, length);
              if (d) {
                arr[i] = "";
                onChange(arr.join(""));
              } else if (i > 0) {
                arr[i - 1] = "";
                onChange(arr.join(""));
                setTimeout(() => refs[i - 1]?.focus(), 0);
              }
            }
            if (e.key === "ArrowLeft" && i > 0) {
              e.preventDefault();
              refs[i - 1]?.focus();
            }
            if (e.key === "ArrowRight" && i < length - 1) {
              e.preventDefault();
              refs[i + 1]?.focus();
            }
          }}
          onFocus={(e) => e.target.select()}
          onPaste={(e) => {
            e.preventDefault();
            const paste = e.clipboardData
              .getData("text")
              .replace(/\D/g, "")
              .slice(0, length);
            onChange(paste);
            setTimeout(() => refs[Math.min(paste.length, length - 1)]?.focus(), 0);
          }}
        />
      ))}
    </div>
  );
}
