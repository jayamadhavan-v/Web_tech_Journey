console.log("\t\t\tstart here");

console.log("\n---------------------------Array-----------------------");

console.log("array is the non-primitive datatype and it is used to store heterogenetic data")

let arr = ["hi", "how", "are", "you", true, 10.24];

console.log("how to print array ");

console.log(arr);

console.log("how to change the value ");

arr[1]="who";

console.log();

arr[11] = "end";
for (let index = 0; index < arr.length; index++) {
    console.log(arr[index]);

}

console.log(arr);

console.log("array destructing");

let [_hi, _how] = arr;

console.log(_hi);

console.log(_how);

console.log("method of array");

console.log("\n1.push()\n");

console.log("it is used to add the element to array\n");

let fruits = ["apple","orange","strawberry","pomegranate"];

console.log(fruits)

fruits.push("banana");

console.log(fruits);

console.log("\n2.pop()\n");

console.log("it is used to remove the last element from the array\n ");

fruits.pop();

console.log(fruits);

console.log("\n3.unshift()\n");

console.log("it used to add the element in the starting of the array");

fruits.unshift("fig");

console.log(fruits);

console.log("\n4.shift()\n");

console.log("it is used to remove the element from the starting of the array\n ");

fruits.shift();

console.log(fruits);

console.log("\n5.indexof()\n");

console.log("it is used to find the index of the value from the start ");

console.log("index of Orange : "+fruits.indexOf("orange"));


console.log("\n6.lastindexof()\n");

console.log("i will find the given the values index from the last ");

console.log("index of apple : "+fruits.lastIndexOf("apple"));

console.log("\n7.includes()\n");

console.log("it is used to check whether  element is present or not in the array and it will return boolean datatype ");

console.log("apple is present in the array : " + fruits.includes("apple"));


console.log("\n8.concat()\n");

console.log("it is used to add or combine two or more element ");

let _frontend = ["html","css","js","react.js","nextjs"];

console.log(_frontend);
let _backend = ["node.js","express.js","nest.js"];

console.log(_backend);
let _fullStack = _frontend.concat(_backend);

console.log(_fullStack);


console.log("\n\t\t\t end here");