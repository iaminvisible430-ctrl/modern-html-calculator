let currentInput = '0';
let expression = '';
const display = document.getElementById('display');
const historyEl = document.getElementById('history');

function updateDisplay() {
  display.textContent = currentInput;
  historyEl.textContent = expression;
}

function appendChar(char) {
  if (currentInput === '0' && !['+', '-', '*', '/'].includes(char)) {
    currentInput = char;
  } else {
    currentInput += char;
  }
  updateDisplay();
}

function clearCalc() {
  currentInput = '0';
  expression = '';
  updateDisplay();
}

function calculate() {
  try {
    expression = currentInput;
    let sanitized = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
    let res = eval(sanitized);
    currentInput = String(res);
    updateDisplay();
  } catch (err) {
    currentInput = 'Error';
    updateDisplay();
  }
}