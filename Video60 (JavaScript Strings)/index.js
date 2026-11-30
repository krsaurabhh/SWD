console.log("JavaScript Strings");

//Accessing Characters in a String
//JavaScript uses zero-based indexing, which means the first character starts at index 0, not 1.

let a = "Saurabh";

console.log(a[0]);
console.log(a[1]);
console.log(a[2]);
console.log(a[3]);
console.log(a[4]);
console.log(a[5]);
console.log(a[6]);

// Length of a String - Use the .length property to find the total number of characters in a string.
console.log(a.length);

//Template Literals

let n = "Saurabh";
let friend = "Akanksha";
console.log("His name is " + n + "and his friends name is " + friend);
console.log(`His name is ${n} and his friends name is ${friend}`);

//String Properties
let b = "Shivam";

console.log(b.toUpperCase);
console.log(b.toLowerCase);
console.log(b.length);
console.log(b.slice(1, 5));
console.log(b.replace("i", "u"));
console.log(b.concat(a, "Shubham"));