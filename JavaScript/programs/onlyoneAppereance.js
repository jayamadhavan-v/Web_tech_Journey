const { RiSafariFill } = require("react-icons/ri");


let arr = [2,1,3,1,3,2,4];

//brute force o(n^2);

for(let i = 0 ;i<arr.length;i++){
    let count = 0;
    for(let j = 0;j<arr.length;j++){
        if(arr[i]==arr[j]){
            count++;
        }
    }
    if(count ==1){
        console.log(arr[i]);
        break;
    }
}

//optimal solution  0(n);



let result  = 0;
for(let i = 0 ; i<arr.length;i++){
        result ^=arr[i];
}
console.log(result);
