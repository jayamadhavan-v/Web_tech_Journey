// // console.log("functions")

// // function add(){
// //     console.log("this is add function ");
// // }

// // add();


// // function sub(a,b){
// //     console.log(`sub of ${a} and ${b} is ${a-b}`);
// // }

// // sub(15,5);

// // let _arrowfunction = ()=>{
// //     console.log("this is an arrow function ")
// // }


// let primeNumber = (j)=>{
//     for(i = 2 ; i < j ; i++){
//         if(Math.floor(j%2)== 0){
//             return  console.log("pn")
//         }
//     }
// }

// primeNumber(25);


let asmstrong = (no) =>{
    let copy = no;
    let store  = 0 ;

    let pow  = getCount(no);
    console.log(pow);
    while(no > 0){
        let rem = Math.floor(no % 10);
        console.log("rem"+rem);
        store = store + Math.pow(rem,pow);
        console.log("pow"+Math.pow(rem,pow))
        console.log(store)
        no = Math.floor(no/10);
        console.log(no)
    }

    return copy == no ?true : false ;

}

let getCount = (no)=>{
    let cnt = 0 ;
    while(no > 0){
        cnt++;
        no = Math.floor(no/10);
        console.log(cnt+"   cnt")
    }
    return cnt;
}

//  asmstrong(153);

 console.log(asmstrong(153));