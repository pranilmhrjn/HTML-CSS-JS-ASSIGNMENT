// Q1. Create and Call a Function

function greet () {
  console.log('Welcome to JavaScript Programming!')
}

greet()

// Q2. Function with Parameters

function displayName (name) {
  console.log('Hello, ' + name + '! Welcome to the class.')
}

displayName('Ram')

// Q3. Add Two Numbers Using a Function

function addNumbers (a, b) {
  let sum = a + b
  console.log('Sum:', sum)
}

addNumbers(10, 20)

// Q4. Find the Square of a Number

function findSquare (number) {
  let square = number * number
  console.log('Square:', square)
}

findSquare(5)

// Q5. Function with Return Value

function calculateArea (length, width) {
  return length * width
}

let area = calculateArea(10, 5)

console.log('Area:', area)

// Q6. Check Even or Odd Using a Function

function checkEvenOdd (number) {
  if (number % 2 == 0) {
    console.log('Even Number')
  } else {
    console.log('Odd Number')
  }
}

checkEvenOdd(7)

// Q7. Find the Largest of Two Numbers

function findLargest (a, b) {
  if (a > b) {
    console.log('Largest Number:', a)
  } else if (b > a) {
    console.log('Largest Number:', b)
  } else {
    console.log('Both numbers are equal.')
  }
}

findLargest(25, 40)

// Q8. Calculate the Sum of Array Elements Using a Function

function calculateSum (numbers) {
  let sum = 0

  for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i]
  }

  return sum
}

let numbers = [10, 20, 30, 40, 50]

let result = calculateSum(numbers)

console.log('Total Sum:', result)

// Q9. Create a Function to Calculate Student Grades

function calculateGrade (marks) {
  if (marks < 0 || marks > 100) {
    return 'Invalid Marks'
  } else if (marks >= 90) {
    return 'A+'
  } else if (marks >= 80) {
    return 'A'
  } else if (marks >= 70) {
    return 'B'
  } else if (marks >= 60) {
    return 'C'
  } else if (marks >= 50) {
    return 'D'
  } else {
    return 'F'
  }
}

let grade1 = calculateGrade(95)
let grade2 = calculateGrade(85)
let grade3 = calculateGrade(75)
let grade4 = calculateGrade(55)

console.log('Grade for 95:', grade1)
console.log('Grade for 85:', grade2)
console.log('Grade for 75:', grade3)
console.log('Grade for 55:', grade4)

// Q10. Create an Arrow Function

const multiplyNumbers = (a, b) => {
  return a * b
}

let multiplication = multiplyNumbers(5, 4)

console.log('Multiplication:', multiplication)
