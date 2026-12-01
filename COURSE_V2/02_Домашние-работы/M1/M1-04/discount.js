function discount(member, promo) {
  if (typeof member !== "boolean" || typeof promo !== "boolean") {
    throw new Error("BAD_FLAGS");
  }
  return member || promo ? 10 : 0;
}
module.exports = { discount };
