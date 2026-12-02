// variable hoisting 

//  moving the declaration of the top of execution 

//  if we access any variable before its declaration before js will move the declaration into top of the execution.
console.log(a);
var a;

let b = 20;
console.log(b);

a = 50;


const z = a;

console.log(z);

a = 45;