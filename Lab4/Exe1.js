'use strict'

const sum = (...args) =>{
    let result = 0;
    for(let i = 0; i < args.length; i++) {
         result += args[i];
    }
   return result;
   
}
console.log(sum(5,10,10));

const sum2 = (...args) =>{
    let result = 0;

    for( const num of args){
        result += num;
    }
    return result;
}

console.log(sum2(5,10,10));


const sum3 = (...args) => {
    let result = 0;
    let i = 0;
    while(i < args.length){
       
        result += args[i];
        i++;
    }
    return result
}

console.log(sum3(5,10,10));


const sum4 = (...args) => {
    let result = 0;
    let i = 0;
     do{
        result += args[i];
        i++;

    }  while(i < args.length)

    return result
}

console.log(sum4(5,10,10));

