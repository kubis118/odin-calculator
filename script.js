let displayValue = document.querySelector(".display")
const clearButton = document.querySelector("#clear")
const numButtons = document.querySelectorAll(".number")
const operatorButtons = document.querySelectorAll(".operator")
const resultButton = document.querySelector(".result")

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
    val1 = Number(a)
    val2 = Number(b)
    if (oper === "+") {
        return add(val1, val2)
    } else if (oper === "-") {
        return subtract(val1, val2)
    } else if (oper === "*") {
        return multiply(val1, val2)
    } else if (oper === "/") {
        return divide(val1, val2)
    }
}

function calculateResult() {
    result = Math.round(operate(val1, val2, operator) * 100) / 100
    updateDisplay(result)
    clearValues()
}

function clear() {
    displayValue.textContent = ""
    clearValues()

}

function clearValues() {
    val1 = ""
    val2 = ""
    operator = ""
    result = ""
}

function updateDisplay(val1 = "", val2 = "", operator = "", result = "") {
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