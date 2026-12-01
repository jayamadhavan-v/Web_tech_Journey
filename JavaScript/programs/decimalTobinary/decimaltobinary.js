console.log("start");

let _decimalToBinary = (_given) => {
    let _result = 0;
    while (_given > 0) {
        if (Math.floor(_given % 2) !== 0) {
            // _result += (_result * 10) + 1;
            console.log("1");
        } else {
            // _result += (_result * 10) + 0;
            console.log("0")
        }
        _given = Math.floor(_given / 10);
    }
    console.log(_result);
}

_decimalToBinary(10);
console.log("stop");