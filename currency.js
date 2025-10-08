export function formatINR(amount) {
  const value = Number.isFinite(amount) ? amount : 0;
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(value);
  } catch (_) {
    return `₹${value.toFixed(2)}`;
  }
}

export default formatINR;


