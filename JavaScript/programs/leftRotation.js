console.log("start here");

console.log("left rotate");

let arr= [1,2,3,4,5];

console.log(arr);

arr.unshift(arr[arr.length-1]);

arr.pop();

// setTimeout(()=>{
//     console.log(arr);
// },1000);

console.log("right rotate");

let arr2=[3,4,5,6,7,8];``
console.log(arr2);

for(let i=0;i< 3;i++){
    arr2.push(arr2[0]);
    arr2.shift();
}

console.log(arr2); 

// concept behind it 

/*
    take the element 
    add the copy of it either left end or right end 
    remove the original element 
*/

// arr.push(arr[0]);

// arr.shift();

console.log(arr);

let _arr = [1,2,3,4,5];

console.log(_arr);

let last  = _arr[_arr.length-1];

for(let i=0;i<_arr.length-2;i++){
    
    _arr[i]=arr[i+1];
   
}

arr[0] = last;

console.log(_arr);
console.log("end here");