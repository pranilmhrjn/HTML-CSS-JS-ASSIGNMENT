// ==========================================
// HTML, CSS AND JS ASSIGNMENT
// ARRAY MANIPULATION (Q1 - Q10)
// ==========================================

// Q1. Create and Display an Array

let students1 = ['Ram', 'Hari', 'Sita', 'Gita', 'Shyam']

for (let i = 0; i < students1.length; i++) {
  console.log(students1[i])
}

// Q2. Add Elements to an Array

let fruits = ['Apple', 'Banana', 'Mango', 'Orange', 'Grapes']

let newFruit = prompt('Q2: Enter a new fruit name:')

fruits.push(newFruit)

console.log('Updated Fruits:', fruits)

// Q3. Remove the Last Element

let numbers1 = [10, 20, 30, 40, 50, 60]

numbers1.pop()

console.log('Updated Array:', numbers1)

// Q4. Remove the First Element

let cities = ['Kathmandu', 'Pokhara', 'Lalitpur', 'Bhaktapur', 'Chitwan']

cities.shift()

console.log('Remaining Cities:', cities)

// Q5. Add an Element at the Beginning

let languages = ['Python', 'Java', 'C++', 'PHP']

languages.unshift('JavaScript')

console.log('Updated Languages:', languages)

// Q6. Search for an Element

let students2 = [
  'Ram',
  'Hari',
  'Sita',
  'Gita',
  'Shyam',
  'Ramesh',
  'Aayush',
  'Bikash'
]

let searchName = prompt('Q6: Enter a student name:')

if (students2.includes(searchName)) {
  console.log('Student Found')
} else {
  console.log('Student Not Found')
}

// Q7. Find the Sum of Array Elements

let numbers2 = [10, 20, 30, 40, 50]

let sum = 0

for (let i = 0; i < numbers2.length; i++) {
  sum = sum + numbers2[i]
}

console.log('Total Sum:', sum)

// Q8. Find the Largest Number

let numbers3 = [12, 45, 7, 89, 23, 56, 10]

let largest = numbers3[0]

for (let i = 1; i < numbers3.length; i++) {
  if (numbers3[i] > largest) {
    largest = numbers3[i]
  }
}

console.log('Largest Number:', largest)

// Q9. Update an Array Element

let subjects = ['English', 'Math', 'Science', 'Computer', 'Nepali']

subjects[2] = 'JavaScript'

console.log('Updated Subjects:', subjects)

// Q10. Reverse an Array

let numbers4 = [10, 20, 30, 40, 50]

numbers4.reverse()

console.log('Reversed Array:', numbers4)
