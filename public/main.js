import { initialState, press } from "./calculator.js";

const result = document.querySelector("#result");
const expression = document.querySelector("#expression");
let state = initialState;

function activate(key) {
  state = press(state, key);
  result.textContent = state.display;
  result.classList.toggle("compact", state.display.length > 9);
  expression.textContent = state.expression;
}

for (const button of document.querySelectorAll("[data-key]")) {
  button.addEventListener("click", () => activate(button.dataset.key));
}

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing)
    return;
  const shortcuts = { Escape: "clear", Backspace: "delete", Enter: "=" };
  const key = Object.hasOwn(shortcuts, event.key)
    ? shortcuts[event.key]
    : event.key;
  if (!Object.hasOwn(shortcuts, event.key) && !/^[0-9.+*/=-]$/.test(key))
    return;
  event.preventDefault();
  activate(key);
});
