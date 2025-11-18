
let display = document.getElementById('display');
let currentInput = '0 ';
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function appendToDisplay(value) {
  if (shouldResetDisplay) {
    currentInput = '0';
    shouldResetDisplay = false;
  }

  if (currentInput === '0' && value !== '.') {
    currentInput = value;
  } else {
    currentInput += value;
  }
  updateDisplay();
}

function clearDisplay() {
  currentInput = '0';
  updateDisplay();
}

function deleteLast() {
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = '0';
  }
  updateDisplay();
}

function calculate() {
  try {
    let expression = currentInput
      .replace(/x/g, '*')
      .replace(/-/g, '-');

    let result = Function('"use strict"; return (' + expression + ')')();

    // buat cek hasil (biar inget)
    if (!isFinite(result)) {
      currentInput = 'Error';
    } else {
      currentInput = parseFloat(result.toFixed(8)).toString();
    }
  } catch (e) {
    currentInput = 'Error';
  }

  shouldResetDisplay = true;
  updateDisplay();
}

updateDisplay();