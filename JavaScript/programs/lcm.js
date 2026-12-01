console.log("start");

let _lcm = (g1,g2)=>{
    let max = Math.max(g1,g2);
    let min = Math.min(g1,g2);
    for(i = 1 ; i<= max;i++){
        if(max*i /min == 0){
            return i;
        }
    }
}

let _result = _lcm(9,12);
console.log(_result);
console.log("end");