const display = document.getElementById('display');
let firstOperand = null;
let secondOperand = false;
let operator = null;

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const number = button.dataset.number;
        const action = button.dataset.action;

        if(number !== undefined) {
            inputNumber(number);
        } else if(action !== undefined) {
            handleOperator(action);
        }
        updateDisplay();
    });
});

function inputNumber(num) {
    if(secondOperand) {
        display.textContent = num;
        secondOperand = false;
    } else {
        if(display.textContent === '0') {
            display.textContent = num;
        } else {
            display.textContent += num;
        }
    }
}

function handleOperator(op) {
    const currentValue = parseFloat(display.textContent);

    if(op === 'clear') {
        display.textContent = '0';
        firstOperand = null;
        operator = null;
    } else if(op === 'sign') {
        display.textContent = (parseFloat(display.textContent) * -1).toString();
    } else if(op === 'percent') {
        display.textContent = (parseFloat(display.textContent) / 100).toString();
    } else if(op === 'equals') {
        if(operator && firstOperand !== null) {
            display.textContent = calculate(firstOperand, currentValue, operator);
            firstOperand = null;
            operator = null;
        }
    } else {
        if(firstOperand !== null && operator) {
            display.textContent = calculate(firstOperand, currentValue, operator);
        }
        firstOperand = parseFloat(display.textContent);
        operator = op;
        secondOperand = true;
    }
}

function calculate(a, b, op) {
    switch(op) {
        case 'add': return a + b;
        case 'subtract': return a - b;
        case 'multiply': return a * b;
        case 'divide': return a / b;
        default: return b;
    }
}

function updateDisplay() {
    display.textContent = display.textContent;
}
