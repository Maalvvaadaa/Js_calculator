//.javascript
const display = document.getElementById('display')
const numbers = document.querySelectorAll('.number')
const equals = document.querySelector('.equal')
const operstors = document.querySelectorAll('.operator')
const clear = document.querySelector('.clear')
let firstNumber = ''
let secoundNumber = ''
let operatorVal = ''
let result = ''

// console.log('operators:', operstors)
// console.log('display:', display)
// console.log('numbers:', typeof numbers)t

numbers.forEach(number => {
  number.addEventListener('click', function (e) {
    e.preventDefault()
    // console.log(number.textContent)

    // console.log('numbers:', typeof number.textContent)

    if (operatorVal === '') {
      firstNumber += number.textContent
      // firstNumber = firstNumber + number.textContent
      console.log('first:', firstNumber)
      display.textContent = firstNumber
    } else {
      secoundNumber += number.textContent
      console.log('second:', secoundNumber)
      display.textContent = `${firstNumber} ${operatorVal} ${secoundNumber}`
    }
  })
})

operstors.forEach(operator => {
  operator.addEventListener('click', function () {
    if (firstNumber === '') return

    operatorVal = operator.textContent
    console.log('operator:', operatorVal)

    display.textContent = `${firstNumber} ${operatorVal} `
  })
})

equals.addEventListener('click', function () {
  if (firstNumber === '' || secoundNumber === '' || operatorVal === '') return

  const num1 = Number(firstNumber)
  const num2 = Number(secoundNumber)

  if (operatorVal === '+') {
    // console.log('oper:', operatorVal)
    result = num1 + num2
  } else if (operatorVal === '−') {
    // console.log('oper:', operatorVal)
    result = num1 - num2
    // console.log('sub:', result)
  } else if (operatorVal === '×') {
    // console.log('oper:', operatorVal)
    result = num1 * num2
  } else if (operatorVal === '÷') {
    // console.log('oper:', operatorVal)
    result = num2 === 0 ? 'Error' : num1 / num2
  }

  display.textContent = result

  // prepare for next calculation
  firstNumber = result.toString()
  secoundNumber = ''
  operatorVal = ''
})

clear.addEventListener('click', function () {
  display.textContent = ''
  firstNumber = ''
  secoundNumber = ''
  operatorVal = ''
})