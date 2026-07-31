let displayValue = document.querySelector(".display")
const clearButton = document.querySelector("#clear")
const numButtons = document.querySelectorAll(".number")
const operatorButtons = document.querySelectorAll(".operator")
const resultButton = document.querySelector(".result")
const button0 = document.querySelector("#no0")

let val1 = ""
let val2 = ""
let operator = ""
let result = ""


function add(a, b) {
    return a + b
}

function subtract(a, b) {
    return a - b
}

function multiply(a, b) {
    return a * b
}

function divide(a, b) {
    if (b === 0) {
        return "error"
    } else {
        return (a / b)
    }
}

function operate(a, b, oper) {
    num1 = Number(a)
    num2 = Number(b)
    if (oper === "+") {
        return add(num1, num2)
    } else if (oper === "-") {
        return subtract(num1, num2)
    } else if (oper === "*") {
        return multiply(num1, num2)
    } else if (oper === "/") {
        return divide(num1, num2)
    }
}

function calculateResult() {
    let calculatedResult = operate(val1, val2, operator)

    if (calculatedResult != "error") {
        result = Math.round(calculatedResult * 100) / 100
    } else {
        result = calculatedResult
    }
    updateDisplay(result)
    clearValues()
}

function clear() {
    displayValue.textContent = ""
    result = ""
    clearValues()

}

function clearValues() {
    val1 = ""
    val2 = ""
    operator = ""
}

function updateDisplay() {
    if (result === "") {
        displayValue.textContent = val1 + operator + val2
    } else {
        displayValue.textContent = result
    }
}

clearButton.addEventListener("click", clear)

numButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const num = button.textContent

        if (operator === "") {
            val1 += num
        } else {
            val2 += num
        }

        updateDisplay(val1, val2, operator)
    })
})

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const op = button.textContent

        if (operator === "") {
            operator = op
            updateDisplay(val1, val2, operator)
        } else {
            calculateResult()
        }
    })
})

resultButton.addEventListener("click", calculateResult)