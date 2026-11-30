// Create a faulty calculator using JavaScript

// This faulty calculator does following:
// 1. It takes two numbers as input from the user
// 2. It perfoms wrong operations as follows:

// + ---> -
// * ---> +
// - ---> /
// / ---> **

// It performs wrong operation 10% of the times

let random = Math.random()
console.log(random)
let a = prompt("Enter first number")
let c = prompt("Enter operation")
let b = prompt("Enter second number")

let obj = {
    "+": "-",
    "*": "+",
    "-": "/",
    "/": "**",
}

//Perform correct calculation
if (random > 0.1) {
    console.log(`The result is (${a} ${c} ${b})`)
    alert(`The result is ${eval(`${a} ${c} ${b}`)}`)
}

//Perform wrong calculation
else {
    c = obj[c]
    console.log(`The result is (${a} ${c} ${b})`)
    alert(`The result is ${eval(`${a} ${c} ${b}`)}`)
}