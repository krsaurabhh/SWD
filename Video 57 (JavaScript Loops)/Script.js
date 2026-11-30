// For Loop

let a = 1;

for (let i = 0; i < 100; i++) {
    console.log(a + i);
}

let b = 100;

for (let e = 0; e < 1000; e++) {
    console.log(b + e);
}
// ------------------------------------------

// ForIn Loop

let obj = {
    name: "Saurabh",
    role: "Coder",
    company: "Saurabh AI",
}

for (const key in obj) {
    const element = obj[key];
    console.log(key, element);
}
// ------------------------------------------

// ForOf Loop

for (const c of "object") {
    console.log(c);
}
// ------------------------------------------

// While

let d = 0;

while (d < 10) {
    console.log(d);
    d++
}
// ------------------------------------------

// DO

let e = 0;
do {
    console.log(e);
    e++
} while (e < 6);