//print multiply in user passing number - limit(100)

// eg : 5 -> 5,10,15,20,25,30....100

// let userGivenVal = 2;
// let result = [];

// for(let i=1; i<=100; i++){
//     let mult = i * userGivenVal;
//     if(mult <= 100){
//         result.push(mult)
//     }else{
//         break;
//     }
// }

// console.log(result);


function multiply(value,limit){
    let tillLimit = [];
    for(let i = 1; i <=limit; i++ ){
        tillLimit.push(i)
    }
    // console.log(tillLimit);

    let finalResult = [];
    let start =1;
    for(let j=0; j<=tillLimit.length; j++){
        if(tillLimit[j] % value == 0){
            console.log(`${start} * ${value} = ${tillLimit[j]}`);
            document.writeln(`${start} * ${value} = ${tillLimit[j]} <br>`)
            start++;
            
        }
    }
    
}

// multiply(5,100);



// new challenge : [1,1,2,3,3,4]

/* 
[1,1,2,3,3,4] = > [2,4] => 2 => 
1) leaset duplicates
2) first least

*/



// step 1: 
// 1 ; 2
// 2 : 1
// 3 : 2
// 4 : 1

// step2: 
// least 
// 2: 1,
// 4, 1

// step3
// lowsest key 2

let questionArray = [1,1,2,3,3,4];


function firstLeastDuplicated(arr){
    if(!arr || arr.length == 0) return undefined;
    
    const hashMapjs = new Map();

    for (const x of arr) hashMapjs.set(x, (hashMapjs.get(x) || 0) + 1)

    const minFreq = Math.min(...hashMapjs.values());

    for(const y of arr){
        if(hashMapjs.get(y) === minFreq){
            return y
        }
    }
    return undefined;        
    
}

console.log(firstLeastDuplicated(questionArray));
