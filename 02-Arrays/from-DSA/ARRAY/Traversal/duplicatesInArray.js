function findDuplicates(arr){
    let seen = [];
    let duplicates = [];

    for(let i = 0; i < arr.length; i++){
        let current = arr[i];
        if(seen.includes(current)){
            duplicates.push(current);
        }else{
            seen.push(current);
        }
    }
    return duplicates;
}

let arr = [1,2,3,3,4,5,5,6,7,8,9,9];
console.log(findDuplicates(arr));