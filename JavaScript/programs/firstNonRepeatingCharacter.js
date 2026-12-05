let a = "abcdabbedx";

for(i=0;i<a.length;i++){
    let ch = a.charAt(i);

    if(a.indexOf(ch) == a.lastIndexOf(ch)){
        console.log(ch);
    }

}

console.log("\t\tend here ");


