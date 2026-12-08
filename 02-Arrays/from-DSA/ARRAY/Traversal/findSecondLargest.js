function secondLargest(arr){
    let largest =  arr[0];
    let secondLargest = 0;

    for(let i = 1; i < arr.length; i++){
        if(arr[i]>largest){
            largest = arr[i];
        
        }if(arr[i] > secondLargest && arr[i] < largest){
            secondLargest = arr[i];
        }
    }
    return secondLargest;
}

let arr = [1,2,1,5,3,4,5,6,7];
console.log(secondLargest(arr));


