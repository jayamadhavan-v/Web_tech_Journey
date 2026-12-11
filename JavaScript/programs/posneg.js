

console.log("started here");

let swap = (a, b, arr) => {
    let temp = arr[a];
    arr[a] = arr[b];
    arr[b] = temp;
}

let arr = [6, -1, 3, 2, -5, 8, -4, 10];

console.log("original array ");

console.log(arr);

let res = (arr) => {

    let i = 0, j = arr.length - 1;
    while (i < j) {
        if (arr[i] < 0 && arr[j] > 0) {
            swap(i, j, arr);
            i++;
            j--;
        }
        if (arr[i] > 0) {
            i++;
        }
        if (arr[j] < 0) {
            j--;
        }
    };
};

res(arr);

console.log("sorted array ");

console.log(arr);


