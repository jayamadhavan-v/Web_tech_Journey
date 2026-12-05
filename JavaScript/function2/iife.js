console.log("\t\t\t\tstart here ")

console.log("\t\t\tImmediate Invoke Function Expression ");

(
    function () {
        console.log("im iife function");
    }
)();



(
    function () {
        console.log("hi Teju💃 ");
    }
)();

// IIfe is doesn't need to call  it manually 
//  it will call it itself 
// we can use it  


// function currying 

console.log("\t\tfunction currying");
function mutiply(a) {
    return function (b) {
        return function (c) {
            return a * b * c;
        };
    }
}

console.log("adding using the function with 4 number");

function adding(a){
    return function(b){
        return function(c){
            return function(d){
                return a+b+c+d;
            }
        }
    }
}

let _add = adding(1)(2)(3)(4);
console.log(_add);
let result = mutiply(1)(2)(4);


console.log(result);
console.log("\t\t\t\tend here");
