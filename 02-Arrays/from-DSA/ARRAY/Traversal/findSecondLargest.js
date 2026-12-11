function secondLargest(arr){
    let largest = arr[0];
    let secondLargest = null;

    for(let i = 1; i < arr.length; i++){
        if(arr[i] > largest){
            secondLargest = largest;
            largest = arr[i];
        }
        if(arr[i] > secondLargest && arr[i] < largest){
            secondLargest = arr[i]
        }
    }
      return secondLargest;
}

let arr = [12, 45, 7, 89, 34, 100, 23];
console.log(secondLargest(arr));


//in this new version we fix one mistake 
//before we are not stornig the last largest value 
//in this vesrion if we find out a larger then current largest value we will store it in second largest 