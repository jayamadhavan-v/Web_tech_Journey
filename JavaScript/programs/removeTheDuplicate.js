console.log("\t\tstarts here");

let str  = "malayalam";
let ans = "";
for(i = 0;i<str.length;i++){
    let ch = str.charAt(i);
    if(!ans.includes(ch)){
        ans += ch;
    }
}
console.log(ans);

console.log("\t\tends here");