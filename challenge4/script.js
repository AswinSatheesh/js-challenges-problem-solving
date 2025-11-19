let arr = [1,54,78,65,24,36,85,78,95];
let target =7;

// console.log(arr);

function multiplyWithTarget(arr,target){
    let sum=0;
    let status = false;
    
    if(target === undefined || target === null){
        return "Error in target"
    }

    if(arr.length == 0){
        return 'No Value Found'
    }

    // for(let j =0; j<arr.length; j++){
    //     if(typeof arr[j] !== 'number'){
    //         return 'Non Numeric value found'
    //     }
    // }

    arr.filter((val)=>{
        if(typeof val == 'string'){
            status = true
            return;
        }
    })
    

    if(status){
        return "string value found"
    }

    if(typeof target !== 'number'){
        return `target is not a number. its is : ${typeof target}`
    }

    for(let i =0; i < arr.length; i++){
        sum = sum + (arr[i] * target);
    }
    return sum;
}


console.log(multiplyWithTarget(arr,target))
