
const result = document.getElementById("result");
const previous = document.getElementById("previous");

let expression = "";
let justCalculated = false;

function updateDisplay() {
    result.textContent = expression || "0";
}

function addValue(value) {
    if (justCalculated) {
        if (/[0-9.]/.test(value)) {
            expression = "";
        }
        justCalculated = false;
    }

    if (expression.length >= 30) return;

    const last = expression.slice(-1);

    if (/[+\-*/]/.test(value)) {
        if (!expression && value !== "-") return;

        if (/[+\-*/]/.test(last)) {
            if (value === "-" && last !== "-") {
                expression += value;
            } else {
                expression = expression.slice(0, -1) + value;
            }
        } else {
            expression += value;
        }
    } else {
        expression += value;
    }

    updateDisplay();
}

function addDecimal() {
    if (justCalculated) {
        expression = "";
        justCalculated = false;
    }

    const currentNumber = expression.split(/[+\-*/]/).pop();

    if (!currentNumber.includes(".")) {
        expression += currentNumber === "" ? "0." : ".";
    }

    updateDisplay();
}

function clearAll() {
    expression = "";
    previous.textContent = "";
    justCalculated = false;
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    justCalculated = false;
    updateDisplay();
}

function percentage() {
    const match = expression.match(/(\d+\.?\d*|\.\d+)$/);

    if (match) {
        const value = Number(match[0]) / 100;
        expression = expression.slice(0, -match[0].length) + value;
        updateDisplay();
    }
}

function calculate() {
    if (!expression) return;

    try {
        // Only allow numbers and calculator operators.
        if (!/^[0-9+\-*/. ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        // Remove an unfinished operator.
        const cleanExpression = expression.replace(/[+\-*/]+$/, "");

        if (!cleanExpression) return;

        const answer = Function(
            '"use strict"; return (' + cleanExpression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Cannot divide by zero");
        }

        previous.textContent = expression + " =";

        expression = String(
            Number(answer.toPrecision(12))
        );

        justCalculated = true;
        updateDisplay();

    } catch (error) {
        result.textContent = "Error";
        expression = "";
        justCalculated = true;
    }
}

// Button clicks
document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value !== undefined) {
            addValue(value);
        }

        switch (action) {
            case "clear":
                clearAll();
                break;

            case "delete":
                deleteLast();
                break;

            case "decimal":
                addDecimal();
                break;

            case "percent":
                percentage();
                break;

            case "calculate":
                calculate();
                break;
        }
    });
});

// Keyboard support
document.addEventListener("keydown", event => {

    const key = event.key;

    if (/^[0-9+\-*/]$/.test(key)) {
        addValue(key);
    }

    else if (key === ".") {
        addDecimal();
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearAll();
    }

    else if (key === "%") {
        percentage();
    }
});
