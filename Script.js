// Step 1: Grab the display and all buttons
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '0'; // What user is typing now
let previousInput = ''; // Number saved before operator
let operator = null;    // +, -, *, /

// Step 2: Listen for every button click
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent; // Get button text: "7" or "+"
    
    // If it's a number or dot
    if (button.classList.contains('number')) {
      handleNumber(value);
    }
    // If it's +, -, *, /
    else if (button.classList.contains('operator')) {
      handleOperator(value);
    }
    // If it's =
    else if (button.classList.contains('equals')) {
      calculate();
    }
    // If it's C
    else if (button.classList.contains('clear')) {
      clearAll();
    }
    
    // Update screen
    display.value = currentInput;
  });
});

// Step 3: Functions that do the work
function handleNumber(num) {
  if (currentInput === '0' && num !== '.') {
    currentInput = num; // Replace 0 with first number
  } else {
    currentInput += num; // Add number to end
  }
}

function handleOperator(op) {
  previousInput = currentInput; // Save current number
  operator = op; // Save +, -, *, /
  currentInput = '0'; // Reset for next number
}

function calculate() {
  let result;
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  
  if (operator === '+') result = prev + current;
  if (operator === '-') result = prev - current;
  if (operator === '*') result = prev * current;
  if (operator === '/') result = prev / current;
  
  currentInput = result.toString();
  operator = null;
  previousInput = '';
}
// === CURRENCY EXCHANGE FEATURE ===
// Grab currency elements
const fromCurrency = document.querySelector('.from-currency');
const toCurrency = document.querySelector('.to-currency');
const convertBtn = document.querySelector('.convert');
const rateText = document.querySelector('.rate-text');

// When Convert button is clicked
convertBtn.addEventListener('click', async () => {
  const amount = parseFloat(currentInput); // Get number from calculator display
  const from = fromCurrency.value; // NGN, USD, etc
  const to = toCurrency.value;

  if (amount === 0) {
    rateText.textContent = 'Enter amount first';
    return;
  }

  if (from === to) {
    rateText.textContent = 'Same currency selected';
    return;
  }

  rateText.textContent = 'Converting...';

  try {
    // Free API - no key needed. Updates daily
    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    const data = await res.json();

    const rate = data.rates[to]; // Get exchange rate
    const result = (amount * rate).toFixed(2); // Convert + round to 2 decimals

    currentInput = result; // Show result on calculator display
    display.value = currentInput;

    rateText.textContent = `1 ${from} = ${rate.toFixed(4)} ${to} | Updated: ${data.date}`;
  } catch (error) {
    rateText.textContent = 'Error: Check internet';
  }
});

function clearAll() {
  currentInput = '0';
  previousInput = '';
  operator = null;
}