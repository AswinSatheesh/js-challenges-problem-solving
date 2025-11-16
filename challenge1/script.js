
//find the unique value in the Array

let arr =["how","hello","hello","how","what","what","bye","bye","hey"];

// output : ['how','hello','what','bye','hey']

// console.log(arr);

// method1 using predefined funciton
// const result =  new Set(arr);
// const resultArray = [...result]
// console.log(resultArray);


// method2

// function passFunction(arrayInp){
//     return [...new Set(arrayInp)]
// }

// console.log(passFunction(arr));


//method3

// const uniqueArray =(inputArray)=>{
//    let resultArray = []; 
//    for(let i =0; i<inputArray.length; i++){
//     if(!resultArray.includes(inputArray[i])){
//         resultArray.push(inputArray[i]);
//     }
//    }
//    return resultArray;
// }

// console.log(uniqueArray(arr));

//method4 -> without using build in includes() method

function includeMethod(array,checkVal){
    let status = false;
    for(let j =0; j<array.length; j++){
        if(array[j] == checkVal){
            status = true;
        }
    }
    return status;
}


console.log(includeMethod(arr,"hey"))

function ExtractUniqueValues(arrayToExtract){
    let resultArr = [];
    for(let i =0; i<arrayToExtract.length; i++){
        if(!includeMethod(resultArr,arrayToExtract[i])){
            resultArr.push(arrayToExtract[i]);
        }
    }
    return resultArr;
}

console.log(ExtractUniqueValues(arr));