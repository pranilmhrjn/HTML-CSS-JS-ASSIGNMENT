// Q1. Change Text

function changeText () {
  document.getElementById('heading').textContent = 'Welcome to JavaScript DOM!'
}

// Q2. Change Background Color

function changeBackground (color) {
  document.getElementById('colorText').style.backgroundColor = color
}

// Q3. Show and Hide Password

function togglePassword () {
  let password = document.getElementById('password')

  if (password.type === 'password') {
    password.type = 'text'
  } else {
    password.type = 'password'
  }
}

// Q4. Display User Input

function displayName () {
  let name = document.getElementById('studentName').value

  document.getElementById('nameResult').textContent =
    'Hello, ' + name + '! Welcome to the class.'
}

// Q5. Simple Counter

let count = 0

function increment () {
  count++
  document.getElementById('count').textContent = count
}

function decrement () {
  count--
  document.getElementById('count').textContent = count
}

function reset () {
  count = 0
  document.getElementById('count').textContent = count
}

// Q6. Change Image Using DOM

let isCat = true

function changeImage () {
  let image = document.getElementById('animalImage')

  if (isCat) {
    image.src = 'https://placehold.co/200x150?text=Dog'
    image.alt = 'Dog'
  } else {
    image.src = 'https://placehold.co/200x150?text=Cat'
    image.alt = 'Cat'
  }

  isCat = !isCat
}

// Q7. Add New Items to a List

function addItem () {
  let input = document.getElementById('itemInput')
  let item = input.value.trim()

  if (item !== '') {
    let li = document.createElement('li')

    li.textContent = item

    document.getElementById('itemList').appendChild(li)

    input.value = ''
  }
}

// Q8. Remove an Element from a List

function removeStudent () {
  let list = document.getElementById('studentList')

  if (list.lastElementChild) {
    list.lastElementChild.remove()
  }
}

// Q9. Simple Form Validation

function validateForm () {
  let name = document.getElementById('regName').value.trim()
  let email = document.getElementById('email').value.trim()
  let password = document.getElementById('regPassword').value

  let result = document.getElementById('validationResult')

  if (name === '' || email === '' || password === '') {
    result.textContent = 'All fields are required.'
  } else if (name.length < 3) {
    result.textContent = 'Name must contain at least 3 characters.'
  } else if (!email.includes('@')) {
    result.textContent = 'Email must contain @.'
  } else if (password.length < 6) {
    result.textContent = 'Password must contain at least 6 characters.'
  } else {
    result.textContent = 'Registration Successful!'
  }
}

// Q10. Change CSS Class Using DOM

function applyStyling () {
  document.getElementById('domHeading').style.color = 'blue'

  let paragraph = document.getElementById('domParagraph')

  paragraph.style.backgroundColor = 'lightgray'
  paragraph.style.fontSize = '20px'
  paragraph.style.fontWeight = 'bold'
}
