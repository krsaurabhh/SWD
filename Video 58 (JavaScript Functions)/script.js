// Function

function Cool(name) {
    console.log("Hey " + name + " you are nice!");
    console.log("Hey " + name + " you are good!");
    console.log("Hey " + name + " your tshirt is good!");
    console.log("Hey " + name + " your course is good too!");
}

Cool("Saurabh")
// -----------------------------------------------------------------

// Sum Function

function sum(a, b) {
    console.log(a + b);
}
sum(4, 6);
//-----------------------------------------------------------------

// Result Function

function sum(a, b, c = 7) {
    return a + b + c
}

result = sum(3, 5)
result2 = sum(2, 8, 9)

console.log("The sum of these numbers is: ", result);
console.log("The sum of these numbers is: ", result2);
//-----------------------------------------------------------------

// Arrow Function

const func1 = (x) => {
    console.log("I am an arrow function", x);
}

func1(34)
func1(64)
func1(94)
//-----------------------------------------------------------------
