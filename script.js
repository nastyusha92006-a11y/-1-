// ЛР 1. Calculator — логика калькулятора и переключение тем
// ВАШЕ ФИО, гр. ВАША ГРУППА

const resultEl = document.getElementById('result');
const selectTheme = document.getElementById('style-select');
const themeButton = document.getElementById('themeButton');

let current = '0';
let previous = null;
let operator = null;
let resetOnNextDigit = false;

function updateDisplay() {
  if (current.length > 12) {
    current = 'ERROR';
    resetOnNextDigit = true;
  }
  resultEl.textContent = current;
}

function inputDigit(digit) {
  if (current === 'ERROR' || current === '0' || resetOnNextDigit) {
    current = digit;
    resetOnNextDigit = false;
  } else {
    current += digit;
  }
  updateDisplay();
}

function inputDot() {
  if (current === 'ERROR' || resetOnNextDigit) {
    current = '0';
    resetOnNextDigit = false;
  }
  if (!current.includes('.')) {
    current += '.';
  }
  updateDisplay();
}

function clearAll() {
  current = '0';
  previous = null;
  operator = null;
  resetOnNextDigit = false;
  updateDisplay();
}

function squareRoot() {
  if (current !== 'ERROR') {
    let num = parseFloat(current);
    if (num < 0) {
      current = 'ERROR';
    } else {
      current = String(Math.round(Math.sqrt(num) * 1e10) / 1e10);
    }
    resetOnNextDigit = true;
    updateDisplay();
  }
}

function square() {
  if (current !== 'ERROR') {
    let num = parseFloat(current);
    current = String(num * num);
    resetOnNextDigit = true;
    updateDisplay();
  }
}

function absolute() {
  if (current !== 'ERROR') {
    let num = parseFloat(current);
    current = String(Math.abs(num));
    resetOnNextDigit = true;
    updateDisplay();
  }
}

function compute(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '×': return a * b;
    case '÷': 
      if (b === 0) return 'ERROR';
      return a / b;
    default: return b;
  }
}

function chooseOperator(op) {
  if (current === 'ERROR') return;
  if (operator && !resetOnNextDigit) {
    equals();
  }
  previous = current;
  operator = op;
  resetOnNextDigit = true;
}

function equals() {
  if (operator === null || previous === null || current === 'ERROR') return;
  
  const result = compute(parseFloat(previous), parseFloat(current), operator);
  
  if (result === 'ERROR' || isNaN(result) || !isFinite(result)) {
    current = 'ERROR';
    operator = null;
    previous = null;
  } else {
    current = String(Math.round(result * 1e10) / 1e10);
    operator = null;
    previous = null;
  }
  
  resetOnNextDigit = true;
  updateDisplay();
}

// Привязка цифр
document.querySelectorAll('[id^="btn_digit_"]').forEach((btn) => {
  if (btn.id === 'btn_digit_dot') {
    btn.addEventListener('click', inputDot);
  } else {
    const digit = btn.id.replace('btn_digit_', '');
    btn.addEventListener('click', () => inputDigit(digit));
  }
});

// Привязка функций
document.getElementById('btn_op_clear').addEventListener('click', clearAll);
document.getElementById('btn_op_sqrt').addEventListener('click', squareRoot);
document.getElementById('btn_op_square').addEventListener('click', square);
document.getElementById('btn_op_abs').addEventListener('click', absolute);

// Привязка операторов
document.getElementById('btn_op_plus').addEventListener('click', () => chooseOperator('+'));
document.getElementById('btn_op_minus').addEventListener('click', () => chooseOperator('-'));
document.getElementById('btn_op_mult').addEventListener('click', () => chooseOperator('×'));
document.getElementById('btn_op_div').addEventListener('click', () => chooseOperator('÷'));
document.getElementById('btn_op_equal').addEventListener('click', equals);

// Переключение темы (выпадающий список)
selectTheme.addEventListener('change', (e) => {
  if (e.target.value === 'dark') {
    document.body.classList.add('dark');
  } else {
    document.body.classList.remove('dark');
  }
});

// Переключение темы (кнопка)
themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    selectTheme.value = 'dark';
  } else {
    selectTheme.value = 'light';
  }
});
