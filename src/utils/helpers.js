export function formatNumber(n) {
  return Number(n || 0).toLocaleString();
}

export function formatShortNumber(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(0) + "K";
  return String(n);
}

export function generateOTP() {
  return String(100000 + Math.floor(Math.random() * 900000));
}

export function generateReceipt() {
  return "RCP-" + Math.floor(10000000 + Math.random() * 90000000);
}
