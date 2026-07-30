let val1 = 0
let val2 = 0
let operator = ""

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
    return a / b
}

function operate(a, b, oper) {
    if (oper = "+") {
        add(a, b)
    } else if (oper = "-") {
        subtract(a, b)
    } else if (oper = "*") {
        multiply(a, b)
    } else if (oper = "/") {
        divide(a, b)
    }
}