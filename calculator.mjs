export class Calculator {
  constructor() {
    this.display = '0';
    this.storedValue = null;
    this.operator = null;
    this.waitingForOperand = false;
    this.expression = '';
    this.justEvaluated = false;
  }

  inputDigit(digit) {
    if (!/^[0-9]$/.test(String(digit))) return;
    if (this.waitingForOperand || this.justEvaluated) {
      this.display = String(digit);
      this.waitingForOperand = false;
      this.justEvaluated = false;
    } else {
      this.display = this.display === '0' ? String(digit) : this.display + digit;
    }
  }

  inputDecimal() {
    if (this.waitingForOperand || this.justEvaluated) {
      this.display = '0.';
      this.waitingForOperand = false;
      this.justEvaluated = false;
    } else if (!this.display.includes('.')) {
      this.display += '.';
    }
  }

  setOperator(operator) {
    if (!['+', '−', '×', '÷'].includes(operator)) return;
    const value = Number(this.display);
    if (this.operator && !this.waitingForOperand) {
      const result = this.calculate(this.storedValue, value, this.operator);
      if (result === null) return this.fail();
      this.display = this.format(result);
      this.storedValue = result;
    } else {
      this.storedValue = value;
    }
    this.operator = operator;
    this.expression = `${this.display} ${operator}`;
    this.waitingForOperand = true;
    this.justEvaluated = false;
  }

  equals() {
    if (!this.operator || this.waitingForOperand) return;
    const right = Number(this.display);
    const left = this.storedValue;
    const operator = this.operator;
    const result = this.calculate(left, right, operator);
    if (result === null) return this.fail();
    this.expression = `${this.format(left)} ${operator} ${this.format(right)} =`;
    this.display = this.format(result);
    this.storedValue = null;
    this.operator = null;
    this.waitingForOperand = false;
    this.justEvaluated = true;
  }

  calculate(left, right, operator) {
    if (operator === '+') return left + right;
    if (operator === '−') return left - right;
    if (operator === '×') return left * right;
    if (operator === '÷') return right === 0 ? null : left / right;
    return right;
  }

  clear() {
    this.display = '0';
    this.storedValue = null;
    this.operator = null;
    this.waitingForOperand = false;
    this.expression = '';
    this.justEvaluated = false;
  }

  toggleSign() {
    if (this.display !== '0') this.display = this.display.startsWith('-') ? this.display.slice(1) : `-${this.display}`;
  }

  percent() {
    this.display = this.format(Number(this.display) / 100);
    this.justEvaluated = false;
  }

  backspace() {
    if (this.waitingForOperand || this.justEvaluated) return;
    this.display = this.display.length > 1 ? this.display.slice(0, -1) : '0';
    if (this.display === '-') this.display = '0';
  }

  format(value) {
    if (!Number.isFinite(value)) return 'Error';
    return String(Number(value.toPrecision(12)));
  }

  fail() {
    this.display = 'Error';
    this.expression = 'Cannot divide by zero';
    this.storedValue = null;
    this.operator = null;
    this.waitingForOperand = true;
    this.justEvaluated = true;
  }
}
