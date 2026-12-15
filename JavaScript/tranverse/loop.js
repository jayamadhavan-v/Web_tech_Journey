console.log("\t\t\tstarted here ");

console.log("-------------------");

console.log("loops");

console.log("1.for\n2.while\n3.doWhile");

console.log("-------------------");
let str = "doomsday";

for(let i = 0;i<str.length;i++){
    console.log(str[i]);
}

console.log("-------------------");
console.log("for in loop (String)  ");
console.log("-------------------");
for(let i  in str){
    console.log(str[i]);

}
console.log("-------------------");
console.log("for in loop (array)  ");
console.log("-------------------");

let arr1 = [10,20,30,40,50];
for(let i in arr1){
    console.log(i,arr1[i]);
}

console.log("-------------------");

console.log("for in loop ( object )");
console.log("-------------------");

let _laptop = {
    brand : "Asus",
    model : "TUF17",
    color : "black",
    price : 60000,
    RAm : "16GB"
}


for(let key  in _laptop){
    console.log(key+" : "+_laptop[key]);
}

console.log("-------------------");
console.log("for of loop  (String) ");
console.log("-------------------");
for(let i of str){
    console.log(i);
}
console.log("-------------------");
console.log("for of loop  (array) ");
console.log("-------------------");
for(let j of arr1){
console.log(j);
}
console.log("-------------------");
console.log("for of loop is not possible for the object .")
console.log("-------------------");

console.log("\t\t\tended here");