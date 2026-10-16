'use strict';

const inc = (num) =>{
   num.n = 8;
}
const a = { n: 5};
inc(a);
console.dir(a);