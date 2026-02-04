//2. Prime Number Checker
 // Problem: Write a code to check whether the number is prime number or not
 //Example: 7 → 7 is a prime number, 6 → 6 is not a prime number

const numToTest = 6; 
let isPrime = true;
if (numToTest <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i < numToTest; i++) {
        if (numToTest % i === 0) {
            isPrime = false;
            break; 
        }
    }
}


if (isPrime) {
    console.log(`${numToTest} → ${numToTest} is a prime number`);
} else {
    console.log(`${numToTest} → ${numToTest} is not a prime number`);
}