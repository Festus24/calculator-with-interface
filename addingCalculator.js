function showCalculation(){
    let num1 = firstDigit.value
    let num2 = secondDigit.value
    let answer = Number(num1) + Number(num2)
    solution.innerHTML = answer
}
function subtract(){
    let num1 = firstDigit.value
    let num2 = secondDigit.value
    let answer = Number(num1) - Number(num2)
    solution.innerHTML = answer
}
function multiply(){
    let num1 = firstDigit.value
    let num2 = secondDigit.value
    let answer = Number(num1) * Number(num2)
    solution.innerHTML = answer
}
function division(){
    let num1 = firstDigit.value
    let num2 = secondDigit.value
    let answer = Number(num1) / Number(num2)
    solution.innerHTML = answer
}
function power(){
    let num1 = firstDigit.value
    let num2 = secondDigit.value
    let answer = Number(num1) ** Number(num2)
    solution.innerHTML = answer
}