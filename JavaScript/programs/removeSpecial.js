let str = "!@#$%^ERTYUI";

let ans  = "";

for(let i = 0;i<str.length;i++){
    let ch = str.charAt(i);

    if(ch >='a' && ch <='z' || ch >='A' && ch <= 'Z' || ch >='0' && ch <='9'){
        ans = ans +ch ;
    }
}
console.log(ans);
