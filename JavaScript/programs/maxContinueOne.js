console.log("maximum continue one");

let arr =[0,1,1,0,1,0,1,1,1,1,0,1,1,0];

/*

find the one 
then check the element is one 
if true increase cnt 
else store the cnt in max_cnt and make the count as 0 

*/

let maxCnt  = 0,cnt =0 ;
for(let i = 0 ;i<arr.length;i++){

    if(arr[i] == 1){
        cnt ++;
    }
    else{
        if(cnt >maxCnt){
            maxCnt = cnt;
        }
        cnt = 0;
    }
}

console.log(maxCnt);


