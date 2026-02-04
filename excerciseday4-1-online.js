//1. Write a code to check whether the number is odd or even
// Example: 25 → odd number, 2 → even number


const numberToCheck = 25
let isEven;

if (numberToCheck % 2 === 0) {
    isEven = true;
} else {
    isEven = false;
}

if (isEven) {
    console.log(`${numberToCheck} → even number`);
} else {
    console.log(`${numberToCheck} → odd number`);
}

console.log (25)
