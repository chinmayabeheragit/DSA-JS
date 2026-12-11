function frequencyCount(arr, target){
    let count = 0;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === target){
            count++
        }
    }
    return count;
}

let arr = [10,12,13,10,15,10,16]
let target = 10;
console.log(frequencyCount(arr, target));
