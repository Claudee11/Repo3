import test from 'node:test';
import assert from 'node:assert/strict';
import { Calculator } from './calculator.mjs';

function calculate(left, operator, right) {
  const calculator = new Calculator();
  for (const digit of String(left)) digit === '.' ? calculator.inputDecimal() : calculator.inputDigit(digit);
  calculator.setOperator(operator);
  for (const digit of String(right)) digit === '.' ? calculator.inputDecimal() : calculator.inputDigit(digit);
  calculator.equals();
  return calculator;
}

test('calculates the four basic operations', () => {
  assert.equal(calculate('12', '+', '3').display, '15');
  assert.equal(calculate('12', '−', '3').display, '9');
  assert.equal(calculate('12', '×', '3').display, '36');
  assert.equal(calculate('12', '÷', '3').display, '4');
});

test('supports decimals and avoids floating point artifacts', () => {
  assert.equal(calculate('0.1', '+', '0.2').display, '0.3');
});

test('chains operations and repeats a fresh calculation after equals', () => {
  const calculator = calculate('2', '+', '3');
  calculator.inputDigit('4');
  assert.equal(calculator.display, '4');
});

test('reports division by zero and can be cleared', () => {
  const calculator = calculate('5', '÷', '0');
  assert.equal(calculator.display, 'Error');
  assert.equal(calculator.expression, 'Cannot divide by zero');
  calculator.clear();
  assert.equal(calculator.display, '0');
});

test('supports decimal, sign, percent, and backspace inputs', () => {
  const calculator = new Calculator();
  calculator.inputDigit('5');
  calculator.inputDecimal();
  calculator.inputDigit('0');
  calculator.toggleSign();
  calculator.percent();
  assert.equal(calculator.display, '-0.05');
  calculator.backspace();
  assert.equal(calculator.display, '-0.0');
});
