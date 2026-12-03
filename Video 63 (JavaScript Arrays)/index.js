let arr = [1, 2, 4, 5, 7]
// Index   0, 1, 2, 3, 4

console.log(arr, typeof arr);
console.log(arr.length);

arr[0]
console.log(arr[0]);
console.log(arr[2]);
console.log(arr[4]);

console.log(arr.toString());
console.log(arr.join(" and "));
console.log(arr.pop());
arr.push(100);
console.log(arr);
console.log(arr.shift());
arr.unshift(200);
console.log(arr);

let arr2 = [1, 2, 3, 4, 5];
console.log(arr2.reverse());
console.log(arr2.sort());

let arr3 = [1, 2, 3, 4, 5];
console.log(arr3.slice(1, 4));

arr3.splice(1, 3)
console.log(arr3);

delete arr3[1];
console.log(arr3);

let a = [1, 2]
let b = [3, 4]
let c = [5, 6]

let d = a.concat(b, c);
console.log(d);

