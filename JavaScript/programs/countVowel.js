let str= "qwertyuiopasdfghjkl";
let cnt = 0;

for(i =0;i<str.length;i++){
    let ch = str.charAt(i);
    if("aeiouAEIOU".includes(ch)){
        cnt++;
        console.log(str.indexOf(ch)+1);
    }
}
console.log(cnt);