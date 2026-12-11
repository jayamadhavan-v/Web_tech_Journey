console.log("started here ");

let arr = [2, 0, 6, 0, 45, 98, 0];

console.log("original array ");

console.log(arr);

let swap = (a, b, arr) => {
    if (arr[a] !== arr[b]) {
        let temp = arr[a];
        arr[a] = arr[b];
        arr[b] = temp;
    }

}


let i = 0; j = 0;

while (j < arr.length) {

    if (arr[j] != 0) {
        swap(i, j, arr);
        i++;
    }
    j++;
}

console.log("modified array ");

console.log(arr);


console.log("ended here ");
