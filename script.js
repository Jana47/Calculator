let firstNumber = "";
let secondNumber = "";
let operator = "";

function appendNumber(num) {
    if (operator === "") {
            firstNumber += num;
            document.getElementById("display").value = firstNumber;
        } else {
            secondNumber += num;
            document.getElementById("display").value = secondNumber;
        }
}

function setOperator(op) {
    operator = op;
}

function calculate() {
    let num1 = Number(firstNumber);
    let num2 = Number(secondNumber);
    let result = 0;

    if (operator === "+") {
        result = num1 + num2;
    }
    else if (operator === "-") {
        result = num1 - num2;
    }
    else if (operator === "*") {
        result = num1 * num2;
    }
    else if (operator === "/") {
        result = num1 / num2;
    }

    document.getElementById("display").value = result;
    firstNumber = result.toString();
    secondNumber = "";
    operator = "";
}

function clearDisplay() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    document.getElementById("display").value = "";
}