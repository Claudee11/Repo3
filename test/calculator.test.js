import assert from "node:assert/strict";
import test from "node:test";
import { initialState, press } from "../public/calculator.js";

function enter(...keys) {
  return keys.reduce(press, initialState);
}

test("adds, subtracts, multiplies, and divides", () => {
  for (const [operator, expected] of [
    ["+", "10"],
    ["-", "6"],
    ["*", "16"],
    ["/", "4"],
  ]) {
    assert.equal(enter("8", operator, "2", "=").display, expected);
  }
});

test("handles decimal input and suppresses floating-point noise", () => {
  assert.equal(enter(".", "1", ".", "+", ".", "2", "=").display, "0.3");
});

test("chains calculations left to right and replaces an unused operator", () => {
  assert.equal(enter("2", "+", "3", "*", "+", "4", "=").display, "9");
});

test("continues with a result or starts over when a digit is entered", () => {
  assert.equal(enter("2", "+", "3", "=", "*", "2", "=").display, "10");
  assert.equal(enter("2", "+", "3", "=", "7").display, "7");
});

test("reports division by zero and recovers with a new entry", () => {
  assert.equal(enter("9", "/", "0", "=").display, "Error");
  assert.equal(enter("9", "/", "0", "=", "7").display, "7");
});

test("changes sign, deletes digits, and clears pending operations", () => {
  assert.equal(enter("6", "+", "sign", "2", "3", "delete", "=").display, "4");
  assert.deepEqual(enter("6", "+", "3", "clear"), initialState);
});

test("starts a clean entry after changing the sign of an exponential result", () => {
  const result = enter("1", "/", ..."10000000", "=");
  assert.equal(press(result, "sign").display, "-1e-7");
  assert.equal(press(press(result, "sign"), ".").display, "0.");
});

test("caps entry length", () => {
  assert.equal(enter(..."1234567890123").display, "123456789012");
});
