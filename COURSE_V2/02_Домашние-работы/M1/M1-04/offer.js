function offer(member, promo, mobile) {
  for (const value of [member, promo, mobile])
    if (typeof value !== "boolean") {
      throw new Error("BAD_FLAGS");
    }
  return member || promo ? 10 : 0;
}

module.exports = { offer };
