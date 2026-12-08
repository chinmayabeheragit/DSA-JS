function getAlternative(arr){
    let res = [];
    for(let i  = 0; i<arr.length; i+=2){
        res.push(arr[i]);

    }
    return res;
}

const arr = [1, 2, 3, 4, 5, 6, 7];
const res = getAlternative(arr);
console.log(res.join(" "));


//what happen in this code 
//we have a array of numbers imagin arr = [1, 2, 3, 4, 5, 6, 7]
//we have to find the alternative elements in the array means if first 1 came then we have to skip second element and take third
//like that we have to traverse in the array till last digit 
// so what we did genertally we used to travel y i++ thsi time we will use i+=2 so that we can skip the second element 
// and take the third element and push it into the result array
//and then finally push it to he new array 

// what we use here is the step size of 2 in the for loop to skip every second element 
//and we are using the push method to add the alternative elements to the result array
//and finally we are returning the result array which contains the alternative elements of the original array
//and then we are printing the result array using the join method to convert it into a string with space as a separator



// we can also solve this using recursion but it will take more space and time complexity will be more than this approach
