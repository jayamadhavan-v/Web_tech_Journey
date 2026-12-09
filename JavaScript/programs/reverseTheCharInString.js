console.log("started here ");


let _string  = "i love javaScript".trim("");

let resultArr = [];

let charArray = _string.split(" ");
console.log(charArray);

for(let i =0 ;i<charArray.length;i++){

    resultArr.push(charArray[i].split("").reverse().join(" "));
}

console.log(resultArr.join("  "));


console.log("end here");

