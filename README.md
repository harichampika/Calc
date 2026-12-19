# Ex.06 Design of a Standard Calculator
## Date:11.11.26

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :

```
calc.html


<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modern Calculator</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="calculator">

        <div class="header">
            <h2>Calculator</h2>
            
        </div>

        <div class="display">
            <div id="previous"></div>
            <div id="result">0</div>
        </div>

        <div class="buttons">
            <button class="special" data-action="clear">AC</button>
            <button class="special" data-action="delete">DEL</button>
            <button class="special" data-action="percent">%</button>
            <button class="operator" data-value="/">÷</button>

            <button data-value="7">7</button>
            <button data-value="8">8</button>
            <button data-value="9">9</button>
            <button class="operator" data-value="*">×</button>

            <button data-value="4">4</button>
            <button data-value="5">5</button>
            <button data-value="6">6</button>
            <button class="operator" data-value="-">−</button>

            <button data-value="1">1</button>
            <button data-value="2">2</button>
            <button data-value="3">3</button>
            <button class="operator" data-value="+">+</button>

            <button class="zero" data-value="0">0</button>
            <button data-action="decimal">.</button>
            <button class="equal" data-action="calculate">=</button>
        </div>

    

    

    <script src="script.js"></script>
</body>
</html>

script.js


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


style.css


* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', sans-serif;
}

body {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(
        135deg,
        #29203e,
        #54266c,
        #283b75
    );
    padding: 20px;
}

.calculator {
    width: 440px;
    max-width: 100%;
    padding: 32px;
    border-radius: 35px;

    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.2);

    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);

    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
}

.header {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    margin-bottom: 32px;
}

.header h2 {
    color: white;
    font-size: 27px;
    font-weight: 700;
}

.status {
    position: absolute;
    right: 0;
    color: #65ffbd;
    font-size: 14px;
}

.display {
    height: 125px;
    background: rgba(25, 15, 45, 0.38);
    border-radius: 20px;
    margin-bottom: 25px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-end;
    overflow: hidden;
}

#previous {
    color: rgba(255,255,255,0.5);
    font-size: 17px;
    min-height: 25px;
}

#result {
    color: white;
    font-size: 42px;
    font-weight: 400;
    max-width: 100%;
    overflow-x: auto;
    white-space: nowrap;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 15px;
}

button {
    height: 73px;
    border: none;
    border-radius: 19px;
    background: rgba(255,255,255,0.13);
    color: white;
    font-size: 23px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s ease;
}

button:hover {
    background: rgba(255,255,255,0.25);
    transform: translateY(-3px);
}

button:active {
    transform: scale(0.94);
}

.special {
    background: #6954aa;
}

.operator {
    background: #a33df5;
}

.operator:hover {
    background: #bd64ff;
}

.zero {
    grid-column: span 2;
}

.equal {
    background: linear-gradient(135deg, #ed3cba, #9548fa);
}

.equal:hover {
    background: linear-gradient(135deg, #fa59cc, #ae65ff);
}

.footer {
    text-align: center;
    color: rgba(255,255,255,0.55);
    font-size: 14px;
    margin-top: 27px;
}

@media (max-width: 480px) {
    .calculator {
        padding: 22px;
    }

    button {
        height: 65px;
        font-size: 21px;
    }

    .buttons {
        gap: 11px;
    }

    .header h2 {
        font-size: 24px;
    }
}

```

## OUTPUT:

![alt text](<Screenshot (205).png>)

![alt text](<Screenshot (206).png>)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
