let currentInput = '0';
let previousInput = '';
let operator = undefined;
let shouldResetScreen = false;

const currentDisplay = document.getElementById('current');
const historyDisplay = document.getElementById('history');

function updateDisplay() {
    currentDisplay.innerText = currentInput;
    if (operator != null) {
        historyDisplay.innerText = `${previousInput} ${operator}`;
    } else {
        historyDisplay.innerText = '';
    }
}

function appendNumber(number) {
    if (currentInput === '0' || shouldResetScreen) {
        currentInput = '';
        shouldResetScreen = false;
    }
    if (number === '.' && currentInput.includes('.')) return;
    currentInput += number;
    updateDisplay();
}

function chooseOperator(op) {
    if (currentInput === '') return;
    if (previousInput !== '') {
        calculate();
    }
    operator = op;
    previousInput = currentInput;
    shouldResetScreen = true;
    updateDisplay();
}

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': 
            if (current === 0) {
                alert("Cannot divide by zero");
                clearAll();
                return;
            }
            result = prev / current; 
            break;
        default: return;
    }

    currentInput = Math.round(result * 100000000) / 100000000;
    currentInput = currentInput.toString();
    operator = undefined;
    previousInput = '';
    updateDisplay();
}

function specialOp(type) {
    let current = parseFloat(currentInput);
    if (isNaN(current)) return;

    switch (type) {
        case '1/x':
            if (current === 0) { alert("Cannot divide by zero"); return; }
            currentInput = (1 / current).toString();
            break;
        case 'x2':
            currentInput = Math.pow(current, 2).toString();
            break;
        case 'sqrt':
            if (current < 0) { alert("Invalid input"); return; }
            currentInput = Math.sqrt(current).toString();
            break;
        case '%':
            currentInput = (current / 100).toString();
            break;
        case '+/-':
            currentInput = (current * -1).toString();
            break;
    }
    shouldResetScreen = true;
    updateDisplay();
}

function clearAll() {
    currentInput = '0';
    previousInput = '';
    operator = undefined;
    updateDisplay();
}

function clearEntry() {
    currentInput = '0';
    updateDisplay();
}

function backspace() {
    if (shouldResetScreen) return;
    currentInput = currentInput.slice(0, -1);
    if (currentInput === '') currentInput = '0';
    updateDisplay();
}