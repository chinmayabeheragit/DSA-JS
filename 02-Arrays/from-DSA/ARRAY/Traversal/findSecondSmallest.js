function secondSmallest(arr){
    let smallest = arr[0];
    let secondSmallest = null;

    for(let i = 1; i<arr.length; i++){
        if(arr[i] < smallest){
            secondSmallest = smallest;
            smallest = arr[i];
        }
        if(arr[i]< secondSmallest && arr[i] > smallest){
            secondSmallest = arr[i];
        }
    }
    return secondSmallest;
}

let arr = [-10, -20, -30, -40];
console.log(secondSmallest(arr));