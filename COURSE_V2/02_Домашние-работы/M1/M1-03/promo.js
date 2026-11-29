function normalizePromo(code) {
  if (typeof code !== "string") {
    throw new Error("BAD_PROMO");
  }
  const value = code.trim().toUpperCase();
  if (value.length === 0) {
    throw new Error("BAD_PROMO");
  }
  return value;
}
module.exports = { normalizePromo };
