// Write a code to find factorial of a number
// Example: 4! → 4 x 3 x 2 x 1 = 24
// Example: 6! → 6 x 5 x 4 x 3 x 2 x 1 = 720

const numFactorial = 4;
let resultFactorial = 1;
let factorialString = "";
for (let i = numFactorial; i >= 1; i--) {
    resultFactorial *= i;
    factorialString += i;
    if (i > 1) {
        factorialString += " x ";
    }
}


if (numFactorial === 0) {
    console.log("0! → 1 = 1");
} else {
    console.log(`${numFactorial}! → ${factorialString} = ${resultFactorial}`);
}