export const operatorLabels = { "+": "+", "-": "−", "*": "×", "/": "÷" };

export const initialState = {
  display: "0",
  operand: null,
  operator: null,
  fresh: true,
  expression: "",
};

function calculate(left, operator, right) {
  const a = Number(left);
  const b = Number(right);
  const result =
    operator === "+"
      ? a + b
      : operator === "-"
        ? a - b
        : operator === "*"
          ? a * b
          : a / b;
  return Number.isFinite(result)
    ? String(Number(result.toPrecision(12)))
    : "Error";
}

export function press(state, key) {
  if (key === "clear") return initialState;

  if (/^[\d.]$/.test(key)) {
    const base = state.fresh ? "0" : state.display;
    if (key === "." && base.includes(".")) return state;
    if (base.replace(/\D/g, "").length >= 12 && key !== ".") return state;
    const display =
      key !== "." && /^(?:-)?0$/.test(base)
        ? base.slice(0, -1) + key
        : base + key;
    return {
      ...state,
      display,
      fresh: false,
      expression: state.operator ? state.expression : "",
    };
  }

  if (state.display === "Error") return state;

  if (key === "sign" || key === "delete") {
    if (state.fresh && state.operator && key === "delete") return state;
    const base = state.fresh && state.operator ? "0" : state.display;
    const shortened = base.slice(0, -1);
    const display =
      key === "sign"
        ? base.startsWith("-")
          ? base.slice(1)
          : `-${base}`
        : !shortened || shortened === "-" || base.includes("e")
          ? "0"
          : shortened;
    return {
      ...state,
      display,
      fresh: display.includes("e"),
      expression: state.operator ? state.expression : "",
    };
  }

  if (!Object.hasOwn(operatorLabels, key) && key !== "=") return state;
  if (key === "=" && (!state.operator || state.fresh)) return state;

  const ready = state.operator && !state.fresh;
  const display = ready
    ? calculate(state.operand, state.operator, state.display)
    : state.display;
  if (key === "=" || display === "Error") {
    return {
      ...initialState,
      display,
      expression: `${state.operand} ${operatorLabels[state.operator]} ${state.display} =`,
    };
  }

  return {
    display,
    operand: display,
    operator: key,
    fresh: true,
    expression: `${display} ${operatorLabels[key]}`,
  };
}
