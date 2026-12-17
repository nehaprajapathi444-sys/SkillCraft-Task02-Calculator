
const display = document.getElementById("display");
const calculation = document.getElementById("calculation");
const buttons = document.querySelector(".buttons");

let currentInput = "0";
let firstValue = null;
let operator = null;
let waitingForSecondValue = false;
let expression = "";

function updateDisplay() {
    display.value = currentInput;
}

function getSymbol(op) {
    return {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
    }[op];
}

function formatNumber(value) {
    return String(Number(value.toPrecision(10)));
}

function performCalculation(a, b, op) {
    switch (op) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            return b === 0 ? null : a / b;
        default:
            return b;
    }
}

function inputNumber(number) {
    if (currentInput === "Error" || waitingForSecondValue) {
        currentInput = number;
        waitingForSecondValue = false;
    } else if (currentInput === "0") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    if (operator !== null) {
        calculation.textContent =
            expression + " " + getSymbol(operator) + " " + currentInput;
    }

    updateDisplay();
}

function inputDecimal() {
    if (currentInput === "Error" || waitingForSecondValue) {
        currentInput = "0.";
        waitingForSecondValue = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    if (operator !== null) {
        calculation.textContent =
            expression + " " + getSymbol(operator) + " " + currentInput;
    }

    updateDisplay();
}

function chooseOperator(nextOperator) {
    if (currentInput === "Error") return;

    if (operator && !waitingForSecondValue) {
        const result = performCalculation(
            firstValue,
            Number(currentInput),
            operator
        );

        if (result === null) {
            currentInput = "Error";
            updateDisplay();
            return;
        }

        currentInput = formatNumber(result);
        updateDisplay();
    }

    firstValue = Number(currentInput);
    operator = nextOperator;
    expression = currentInput;

    calculation.textContent =
        expression + " " + getSymbol(operator);

    waitingForSecondValue = true;
}

function calculate() {
    if (operator === null || waitingForSecondValue) return;

    const secondValue = Number(currentInput);

    const fullExpression =
        expression + " " + getSymbol(operator) + " " + currentInput;

    const result = performCalculation(
        firstValue,
        secondValue,
        operator
    );

    if (result === null) {
        currentInput = "Error";
        calculation.textContent = fullExpression;
    } else {
        currentInput = formatNumber(result);
        calculation.textContent = fullExpression + " =";
    }

    firstValue = null;
    operator = null;
    waitingForSecondValue = true;

    updateDisplay();
}

function clearCalculator() {
    currentInput = "0";
    firstValue = null;
    operator = null;
    waitingForSecondValue = false;
    expression = "";

    calculation.textContent = "";
    updateDisplay();
}

function deleteNumber() {
    if (currentInput === "Error" || waitingForSecondValue) {
        currentInput = "0";
        waitingForSecondValue = false;
    } else {
        currentInput = currentInput.length > 1
            ? currentInput.slice(0, -1)
            : "0";
    }

    if (operator !== null) {
        calculation.textContent =
            expression + " " + getSymbol(operator) + " " + currentInput;
    }

    updateDisplay();
}

function calculatePercent() {
    if (currentInput === "Error") return;

    currentInput = formatNumber(Number(currentInput) / 100);
    updateDisplay();

    if (operator !== null) {
        calculation.textContent =
            expression + " " + getSymbol(operator) + " " + currentInput;
    } else {
        calculation.textContent = currentInput + " %";
    }
}

buttons.addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (!button) return;

    const value = button.dataset.value;
    const action = button.dataset.action;

    if (value !== undefined) {
        if (["+", "-", "*", "/"].includes(value)) {
            chooseOperator(value);
        } else if (value === ".") {
            inputDecimal();
        } else {
            inputNumber(value);
        }
    }

    if (action === "clear") clearCalculator();
    if (action === "delete") deleteNumber();
    if (action === "percent") calculatePercent();
    if (action === "calculate") calculate();
});

document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        inputNumber(key);
    } else if (key === ".") {
        inputDecimal();
    } else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === "Escape") {
        clearCalculator();
    } else if (key === "%") {
        calculatePercent();
    }
});
