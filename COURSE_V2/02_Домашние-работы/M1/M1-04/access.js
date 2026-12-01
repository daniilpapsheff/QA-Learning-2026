function canAccess(age, accepted) {
  if (typeof accepted !== "boolean") {
    throw new Error("BAD_FLAGS");
  }
  const validAge = Number.isInteger(age) && age >= 18 && age <= 65;
  return validAge && accepted;
}
module.exports = { canAccess };
