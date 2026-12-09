console.log("\t\t\tstart here");

console.log("\n---------------------------Array-----------------------");

console.log("array is the non-primitive datatype and it is used to store heterogenetic data")

let arr = ["hi", "how", "are", "you", true, 10.24];

console.log("how to print array ");

console.log(arr);

console.log("how to change the value ");

arr[1] = "who";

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

let fruits = ["apple", "orange", "strawberry", "pomegranate"];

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

console.log("index of Orange : " + fruits.indexOf("orange"));


console.log("\n6.lastindexof()\n");

console.log("i will find the given the values index from the last ");

console.log("index of apple : " + fruits.lastIndexOf("apple"));

console.log("\n7.includes()\n");

console.log("it is used to check whether  element is present or not in the array and it will return boolean datatype ");

console.log("apple is present in the array : " + fruits.includes("apple"));


console.log("\n8.concat()\n");

console.log("it is used to add or combine two or more element ");

let _frontend = ["html", "css", "js", "react.js", "nextjs"];

console.log(_frontend);
let _backend = ["node.js", "express.js", "nest.js"];

console.log(_backend);
let _fullStack = _frontend.concat(_backend);

console.log(_fullStack);

console.log("\n9.slice(start,end);\n");

console.log("\n it is used to extract the sub Array from the original Array . \n");

let _sliceArray = _fullStack.slice(0, 3);

console.log(_sliceArray);


console.log("\n10.splice(start ,delete count,replace Value );\n");



console.log("\n it is used to delete or remove the some range of element in the original element and store it in the another array and it wont copy the element from the array instead of that it will cut the element from the array.");

console.log("\n it this method we can perform the insert ,update,delete . ");


let _spiceArray = _fullStack.splice(0, 3);

console.log(_spiceArray);
console.log(_fullStack);

let _arrr  = [9,12,4,5,3,7];

console.log(_arrr);

let _arrSplice = _arrr.splice(1,3,99);

console.log(_arrr);

console.log(_arrSplice);


console.log("\n11.reverse():\n");

console.log("it is use to reverse the array ");

let _laptopBrand = ["ASUS","ACER","HP","DELL","MSI","samsung","honor","apple"];


console.log(_laptopBrand.reverse());

let _StringArray = "hi how ".split(" ");

console.log(_StringArray);


console.log("\n12.join()\n");

console.log("it is use to convert the array in the string ");


let _ArrayString = _laptopBrand.join("_");

console.log(_ArrayString);


console.log("\n----------------------reverse the String ---------------------------\n");

let _String  = "madhavan";
let _reversedString  =  _String.split("").reverse().join("");

console.log(_String,_reversedString);


console.log("\n nested Array \n");

let _nestedArr = [1,2,3,[4,5,[6,7,8],9],10];

console.log(_nestedArr);

console.log("\n13.flat(count );\n");

console.log("it is used to combine the nested into single array ");

console.log(_nestedArr.flat(3));





console.log("\n\t\t\t end here");