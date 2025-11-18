console.log("Aswin")

//from an array find the average,maximum,minum,negativenum,positivenum,sum,length

let myarr = [1,22,34,56,-67,12,23,25,67,24,11,-9,45];


function resultObj(arr){
    let finalObj = {
        arrLength : arr.length,
        array : arr,
        avg : 0,
        sum : 0,
        negativeNums : [],
        positveNums : []
    }

    function sum(){
        let sum =0;
        for(let i =0; i< arr.length; i++){
            sum += arr[i];
        }
        return sum;
    }

    function average(){
        let sum =0;
        let length = arr.length;
        let avg = 0

        for(let i =0; i< arr.length; i++){
            sum += arr[i];
        }

        avg = sum/length;
        return avg;

    }

    function maximumNum(){
        let max = Math.max(...arr);
        return max;
    }

    function minimumNum(){
        let min = Math.min(...arr);
        return min;
    }

    function negativeNumList(){
        let negativeList = [];
        for(let i=0; i<arr.length; i++){
            if(arr[i] < 0){
                negativeList.push(arr[i]);
            }
        }
        return negativeList;
    }

    function positiveNumList(){
        let positiveList = [];
        for(let i=0; i<arr.length; i++){
            if(arr[i] > 0){
                positiveList.push(arr[i]);
            }
        }
        return positiveList;
    }

    finalObj.sum = sum();
    finalObj.avg = average();
    finalObj.max = maximumNum();
    finalObj.min = minimumNum();
    finalObj.negativeNums = negativeNumList();
    finalObj.positveNums = positiveNumList();
    
    return finalObj;
}

console.log(resultObj(myarr))