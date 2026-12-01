function step(current, event) {
  const state = { ...current }; // копия: отказ не меняет исходный объект
  if (event === "RESET") {
    return { status: "EMPTY", total: 0 };
  }
  if (event === "ADD" && state.status !== "ORDERED") {
    return { status: "READY", total: 1000 };
  }
  if (event === "APPLY" && state.status === "READY") {
    return { status: "DISCOUNTED", total: 900 };
  }
  if (event === "APPLY" && state.status === "DISCOUNTED") {
    return { status: "DISCOUNTED", total: state.total };
  }
  if (event === "CHECKOUT" && ["READY", "DISCOUNTED"].includes(state.status)) {
    return { status: "ORDERED", total: state.total };
  }
  throw new Error("INVALID_TRANSITION");
}
module.exports = { step };
