// Q1. Create and Display an Object

let student = {
  name: 'Ram',
  age: 20,
  section: 'A',
  course: 'JavaScript'
}

console.log('Student Details:', student)

// Q2. Access Object Properties

let employee = {
  name: 'John',
  age: 25,
  salary: 30000,
  department: 'IT'
}

console.log('Employee Name:', employee.name)
console.log('Employee Salary:', employee.salary)

// Q3. Add New Properties to an Object

let book = {
  title: 'JavaScript Basics',
  author: 'David',
  price: 500
}

book.publisher = 'ABC Publication'
book.pages = 250

console.log('Updated Book:', book)

// Q4. Update Object Properties

let mobile = {
  brand: 'Samsung',
  model: 'Galaxy A15',
  price: 25000,
  color: 'Black'
}

mobile.price = 30000
mobile.color = 'Blue'

console.log('Updated Mobile:', mobile)

// Q5. Delete a Property from an Object

let car = {
  brand: 'Toyota',
  model: 'Corolla',
  year: 2022,
  color: 'White'
}

delete car.color

console.log('Updated Car:', car)

// Q6. Check Whether a Property Exists

let user = {
  username: 'admin',
  email: 'admin@gmail.com',
  password: '12345'
}

if ('email' in user) {
  console.log('Email property exists')
} else {
  console.log('Email property does not exist')
}

// Q7. Loop Through an Object

let product = {
  name: 'Laptop',
  brand: 'Dell',
  price: 80000,
  quantity: 5
}

for (let key in product) {
  console.log(key + ': ' + product[key])
}

// Q8. Calculate Total Price of Products

let shoppingCart = {
  laptop: 80000,
  mouse: 1500,
  keyboard: 2500,
  headphones: 3000
}

let total = 0

for (let key in shoppingCart) {
  total = total + shoppingCart[key]
}

console.log('Total Price:', total)

// Q9. Update Object Property Using User Input

let student2 = {
  name: 'Ram',
  age: 20,
  section: 'A',
  address: 'Kathmandu'
}

let newAddress = prompt('Enter a new address:')

student2.address = newAddress

console.log('Updated Student:', student2)

// Q10. Find a Specific Value in an Object

let student3 = {
  name: 'Hari',
  age: 21,
  section: 'B',
  marks: 85
}

if (student3.marks >= 40) {
  console.log('Student Passed')
} else {
  console.log('Student Failed')
}
