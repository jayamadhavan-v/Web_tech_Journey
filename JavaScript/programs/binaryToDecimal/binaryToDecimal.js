console.log("start");


let _binaryToDecimal = (_given)=>{
    _givenCopy = _given ;
    
    let i = 0 ;
    let _result = 0;
    while(_given> 0){
        let rem = Math.floor(_given%10);

        if(rem !== 0){
            _result += Math.pow(2,i);
        }
        i++;

        _given = Math.floor(_given/10);

    }
    console.log(_result);
}


_binaryToDecimal(101000);

console.log("stop");