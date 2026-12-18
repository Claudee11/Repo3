import { Calculator } from './calculator.mjs';

const calculator = new Calculator();
const result = document.querySelector('#result');
const expression = document.querySelector('#expression');
const keys = document.querySelector('.keypad');

function render() {
  result.textContent = calculator.display;
  expression.textContent = calculator.expression;
  keys.querySelectorAll('[data-operator]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.operator === calculator.operator));
  });
}

function actionFor(button) {
  if (button.dataset.digit !== undefined) calculator.inputDigit(button.dataset.digit);
  else if (button.dataset.operator) calculator.setOperator(button.dataset.operator);
  else if (button.dataset.action === 'decimal') calculator.inputDecimal();
  else if (button.dataset.action === 'equals') calculator.equals();
  else if (button.dataset.action === 'clear') calculator.clear();
  else if (button.dataset.action === 'sign') calculator.toggleSign();
  else if (button.dataset.action === 'percent') calculator.percent();
  render();
}

keys.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button) actionFor(button);
});

document.addEventListener('keydown', (event) => {
  if (/^[0-9]$/.test(event.key)) calculator.inputDigit(event.key);
  else if (event.key === '.') calculator.inputDecimal();
  else if (event.key === '+') calculator.setOperator('+');
  else if (event.key === '-') calculator.setOperator('−');
  else if (event.key === '*') calculator.setOperator('×');
  else if (event.key === '/') { event.preventDefault(); calculator.setOperator('÷'); }
  else if (event.key === 'Enter' || event.key === '=') calculator.equals();
  else if (event.key === 'Backspace') calculator.backspace();
  else if (event.key === 'Escape' || event.key.toLowerCase() === 'c') calculator.clear();
  else return;
  render();
});

render();
