import assert = require("node:assert/strict");
const cart = {
  price: 100,
  calculate(this: { price: number }, quantity: number): number {
    // У внутренней стрелки this взято из окружающего метода.
    const readTotal = (): number => this.price * quantity;
    return readTotal();
  },
};
assert.strictEqual(cart.calculate(3), 300);
const bound = cart.calculate.bind(cart);
assert.strictEqual(bound(4), 400);
const wrapper = (quantity: number): number => cart.calculate(quantity);
assert.strictEqual(wrapper(5), 500);
console.log("THIS: метод прочитал цену своего получателя");
console.log("BOUND: отдельные вызовы дали 400 и 500");
