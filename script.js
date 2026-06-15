// Variables Input
let firstNum = document.querySelector("#number-1")
let secondNum = document.querySelector("#number-2")
let result = document.querySelector("#result")

// Variables Button
const btnPlus = document.querySelector("#btn-plus")
const btnLess = document.querySelector("#btn-less")
const btnMultiply = document.querySelector("#btn-multiply")
const btnDivide = document.querySelector("#btn-divide")

// Logica de los Buttons
btnPlus.addEventListener("click", () => {
    let resultado = firstNum.valueAsNumber + secondNum.valueAsNumber
    result.textContent = `El resultado de la suma es ${resultado}`
})

btnLess.addEventListener("click", () => {
    let resultado = firstNum.valueAsNumber - secondNum.valueAsNumber
    result.textContent = `El resultado de la resta es ${resultado}`
})

btnMultiply.addEventListener("click", () => {
    let resultado = firstNum.valueAsNumber * secondNum.valueAsNumber
    result.textContent = `El resultado de la multiplicacion es ${resultado}`
})

btnDivide.addEventListener("click", () => {
    if (secondNum.valueAsNumber !== 0) {
        let resultado = firstNum.valueAsNumber / secondNum.valueAsNumber
        result.textContent = `El resultado de la division es ${resultado}`
    } else {
        alert("No se puede dividir entre 0")
    }
})