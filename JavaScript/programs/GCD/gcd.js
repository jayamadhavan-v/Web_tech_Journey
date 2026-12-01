console.log("start");
let _gcd = (_g1,_g2)=>{
    while(_g1 != _g2){
        if(_g1 > _g2){
            _g1 = _g1-_g2;
        }
        if(_g2 >_g1){
            _g2 = _g2 - _g1;
        }
    }

    console.log(_g1);
    return _g1;
}

let gcdResult = _gcd(12,9);
console.log("stop");


/*
public int gcd2(int n1 , int n2){
        while (n1 != n2){
            if(n1> n2) n1 = n1-n2;
            if(n2 > n1) n2 = n2-n1;
        }
        return n1;
    }
*/

let _lcm = ( 12 * 9 ) /gcdResult;

console.log(_lcm);