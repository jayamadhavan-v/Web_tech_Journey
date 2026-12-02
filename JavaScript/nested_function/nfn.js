console.log("started");

let outer = (callback) => {
    console.log("outer fn");
    let inner = () => {
        console.log("inner fn");
    }
    inner();
    callback();

}

let another = () => {
    console.log("another function");
}

outer(another);

console.log("end");

let greet = (callback) => {
    console.log("Hello ");
    callback();
}

let sayBye = () => {
    console.log("Goodbye!");
}

greet(sayBye);

console.log("\t\tlexical scoping ");


// lexical scoping 

let outerFn = () => {
    console.log("outer function");

    let outerA = "a";

    let innerFn = () => {
        console.log("inner Function");
        let innerB = "b";
        console.log(outerA);
    }

    innerFn();
    // console.log(innerB);
}

outerFn();

/*

child function can access the properties of the parent function but parent function  cant access the properties of child function 

*/


console.log("\t\tHigher order function and callback function");

// if any function is taking another function as parameter /argument is called as higher order function.

let _outer = () => {
    console.log("HOF outer function");
    return () => {
        console.log("this is inner function")
    }

}
console.log("outer_____");
let result = _outer();
console.log("after function execution");

result();


// callback function 

console.log("call back function ");



let add = (a, b) => {
    return a + b;
}

let sub = (a, b) => {
    return a - b;
}

let calc = (myFn, a, b) => {
   return  myFn(a, b);
}

let _result = calc(add,5,6);

console.log(_result);

console.log("end");