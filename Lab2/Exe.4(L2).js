'use strict';



function range(start,end) {
    let arr = [];
    for (let i = start; i <= end; i++) {
        arr.push(i);   
          }

          return arr;
          
    }


const s = 15;
const e = 30;
const a = range(s,e);
console.log(a)
