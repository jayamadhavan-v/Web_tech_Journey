console.log("\t\t\tstart here ");

let str1 = "string 1";
let str2 = 'STRING_2';
let str3 = `string 3`;
let str4 = '';


// string method


console.log("\n1.length()");

console.log(str1.length);

console.log("\n2.toUpperCase()");

console.log(str2.toUpperCase());

console.log("\n3.toLowerCase()");

console.log(str2.toLowerCase());

console.log("\n4.charAt()");

console.log(str3.charAt(4));
// str4 = str2.toLowerCase();
// console.log(str4);


// day 2 in string 04/12/2026

console.log("\n5.trim()");

let _ename = " David miller   ";

console.log(_ename);

console.log(_ename.trim());

console.log("\n6.include()");

console.log("note : include method is used to check the given value present in it are not ");
console.log(_ename.includes(" "));

console.log("\n7.indexof()");

let _state = "tamilnadu";

console.log(_state.indexOf("a"));

console.log("\n8.lastindexof()");

console.log(_state.lastIndexOf("a"));

console.log("\n9.concat()");

console.log("it is used t combine two strings");

let _first = "jaya";
let _second = "madhavan";

console.log(_first.concat(" ").concat(_second));

let me = "madhavan";
let her = "teju";

console.log(me.concat("❤️", her));

console.log("\n10.replace()")

let msg = "i love chennai because,i live in chennai";

console.log(msg);

console.log(msg.replace("benguluru", "chennai"));


console.log("\n11.replaceAll()");

console.log(msg.replaceAll("chennai", "upt"));


console.log("\n12.split()");

let sentence = "i love japan";

// in split empty quotes will give the char array;
console.log(sentence.split(""));

// in split space quotes will give the sting array;
console.log(sentence.split(" "));


console.log("\n13.slice(start,end)");

let subject = "javaScript";

console.log(subject.slice(0, 4));

// we can't traverse from   right to left  ;
// end index is greater than start index ;

console.log(subject.slice(-4));

console.log("\n14.substring(start,end)");


console.log(subject.substring(3, 0));

//  if we provide the value like 3,0 start greater than end then substring will be swap the value .like 0,3;

console.log(subject.substring(0,-1));

let s1 ="abcd";
let s2 ="bcda";

let s3 = s1.concat(s2);

if(s3.includes(s2)){
    console.log("true");
}else{
    console.log("false");
}

console.log("\t\t\t end here ");