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

// ===== ЯВНАЯ ПРИВЯЗКА ВСЕХ КНОПОК =====

// Цифры
document.getElementById('btn_digit_0').addEventListener('click', () => inputDigit('0'));
document.getElementById('btn_digit_1').addEventListener('click', () => inputDigit('1'));
document.getElementById('btn_digit_2').addEventListener('click', () => inputDigit('2'));
document.getElementById('btn_digit_3').addEventListener('click', () => inputDigit('3'));
document.getElementById('btn_digit_4').addEventListener('click', () => inputDigit('4'));
document.getElementById('btn_digit_5').addEventListener('click', () => inputDigit('5'));
document.getElementById('btn_digit_6').addEventListener('click', () => inputDigit('6'));
document.getElementById('btn_digit_7').addEventListener('click', () => inputDigit('7'));
document.getElementById('btn_digit_8').addEventListener('click', () => inputDigit('8'));
document.getElementById('btn_digit_9').addEventListener('click', () => inputDigit('9')); // ТА САМАЯ ДЕВЯТКА

// Точка
document.getElementById('btn_digit_dot').addEventListener('click', inputDot);

// Функции
document.getElementById('btn_op_clear').addEventListener('click', clearAll);
document.getElementById('btn_op_sqrt').addEventListener('click', squareRoot);
document.getElementById('btn_op_square').addEventListener('click', square);
document.getElementById('btn_op_abs').addEventListener('click', absolute);

// Операторы
document.getElementById('btn_op_plus').addEventListener('click', () => chooseOperator('+'));
document.getElementById('btn_op_minus').addEventListener('click', () => chooseOperator('-'));
document.getElementById('btn_op_mult').addEventListener('click', () => chooseOperator('×'));
document.getElementById('btn_op_div').addEventListener('click', () => chooseOperator('÷'));
document.getElementById('btn_op_equal').addEventListener('click', equals);

// Тема
selectTheme.addEventListener('change', (e) => {
  if (e.target.value === 'dark') {
    document.body.classList.add('dark');
  } else {
    document.body.classList.remove('dark');
  }
});

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    selectTheme.value = 'dark';
  } else {
    selectTheme.value = 'light';
  }
});
