let a1 = [1,3,5,7,9];
let a2 = [2,4,6,8,10];

console.log(a1);

console.log(a2);

let a3 = a1.concat(a2);

console.log(a3);


console.log(a3.sort());

let i=0,j=0;

let a4 = [];

while(i<a1.length || j<a2.length){

    if(a1[i]<a2[j]){
        a4.push(a1[i]);
        i++;
    }else{
        a4.push(a2[j]);
        j++;
    }
}
while(j<a2.length){
    a4.push(a2[j]);
    j++;
}

while(i<a1.length){
    a4.push(a1[i]);
    i++;
}

console.log(a4);

console.log("end here ")