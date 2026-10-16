'use strict';

const n1 =10;
const n2 =15;

function avg (a,b) {
    let avg = (a + b)/2
    console.log(avg);
}

function square (a) {
    let square = a * a;
    return square;
}

function cube (a) {
    let cube = a * a * a;
    return cube;
}

avg(cube(n1), square(n2));



