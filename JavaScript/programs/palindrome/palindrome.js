console.log("start here ");


let str = "madam";

let i = 0;
let j = str.length-1;

let isflag = false;

while (i != j) {
    if (str.charAt(i) != str.charAt(j)) {
        console.log(`${str} not an palindrome`);
        isflag = true;
    }
    i++,j--;
}

if (!isflag) {
    console.log(`${str} is an plaindrome`);
}

console.log("end here ")