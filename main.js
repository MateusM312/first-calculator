const calculator = document.querySelector('.calculator')
const keys = calculator.querySelector('.calculator_keys')
const display = document.querySelector('.calculator_display')

let firstValue = ''
let operator = ''
let waitingForSecond = false

keys.addEventListener('click', e => {
  if (e.target.matches('button')) {
    const key = e.target
    const action = key.dataset.action
    const keyContent = key.textContent
    const displayedNum = display.textContent

    // Número
    if (!action) {
      if (waitingForSecond) {
        display.textContent = keyContent
        waitingForSecond = false
      } else {
        display.textContent = displayedNum === '0' ? keyContent : displayedNum + keyContent
      }
    }

    // Operador
    if (action === 'add' || action === 'subtract' || action === 'multiply' || action === 'divide') {
      firstValue = displayedNum
      operator = action
      waitingForSecond = true
    }

    // Decimal
    if (action === 'decimal') {
      if (!displayedNum.includes('.')) {
        display.textContent = displayedNum + '.'
      }
    }

    // Limpar
    if (action === 'clear') {
      display.textContent = '0'
      firstValue = ''
      operator = ''
      waitingForSecond = false
    }

    // Calcular
    if (action === 'calculate') {
      const secondValue = parseFloat(displayedNum)
      const first = parseFloat(firstValue)

      if (!firstValue || !operator) return

      let result = 0

      if (operator === 'add')      result = first + secondValue
      if (operator === 'subtract') result = first - secondValue
      if (operator === 'multiply') result = first * secondValue
      if (operator === 'divide')   result = first / secondValue

      display.textContent = result
      firstValue = ''
      operator = ''
      waitingForSecond = false
    }
  }
})