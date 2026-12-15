console.log("\t\tstarted here\n");

console.log("Higher order array method");

console.log("\n1.map((element ,index, array  )=>{});\n");

console.log(" * map() method for traversing the array \n * it is used to modify all the element in the array \n * it will return the new array \n * map method can 3 parameter which are \n\t1.element \n\t2.index \n\t3.array")

console.log("")
let a1 =[10,20,30,40,50];

console.log(a1);

let a2 = a1.map((a)=>a*5);

console.log(a2);

let numbers = [1,2,3,4,5,6,7,8,9,10];

console.log(`numbers [${numbers}]`);

numbers.map((number,index)=>{
    console.log(`${index} number ${number}`);
});


let users = ["madhavan","teju","bAla","loki"];

let upper = users.map((user)=>{
    return user.toUpperCase();
})

let upper1 = users.map((user)=>{
    return user == "madhavan"
})
console.log(users);

console.log(upper);

console.log(upper1);


console.log("\n2.filter((element )=>{ filter condition });\n");

console.log("\n it is used to filter the element present in the array \nreturn conditions satisfied element as result \n filter method return type is array")

let prices = [100,300,450,23,780,600,600];

let _filterArray = prices.filter((price)=>{
    return price > 350;
})


console.log(prices);

console.log(_filterArray);

prices = prices.filter((price)=>{
    return price != 600;
})

console.log(prices);

console.log("\n3.find((element )=>{ find condition });\n");

console.log("it is used to find the element \n it will return only element ");


let _someNumber = numbers.find((num)=>{
    return num > 2;
})

console.log(_someNumber);

console.log("\n4.forEach((element, index ,array )=>{ traversing the array});\n");

console.log(" it is used  to traverse the array \n it does'nt return any element or array \n it only used for traversing purpose only .")


numbers.forEach((index,num)=>{
    console.log(num,index);
})

console.log("\n\t\tended here ");