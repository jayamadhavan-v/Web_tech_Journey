console.log("start here");

console.log("left rotate");

let arr= [1,2,3,4,5];

console.log(arr);

arr.unshift(arr[arr.length-1]);

arr.pop();

setTimeout(()=>{
    console.log(arr);
},1000);

console.log("right rotate");

arr.push(arr[0]);

arr.shift();

console.log(arr)
console.log("end here");