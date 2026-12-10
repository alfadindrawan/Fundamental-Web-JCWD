// CALLBACK

// Indirect Callback
function sum (num1,num2,cb){
    return cb(num1+num2)
}

function output(result){
    return result
}

const print = sum(3,5,output);
console.log(print);

// Direct Callback
function sum (num1,num2,cb){
    return cb(num1+num2)
}

const printOut = sum(2,5,(cb) => {
    return cb
});
console.log(printOut);

// 
