// Write a code to print the first N fibonacci numbers
// Example: 15 → 610

const nFib = 15;
let current = 1;  
let previous = 0; 
let resultFib = 0;

for (let i = 1; i <= nFib; i++) {
    if (i === 1) {
        resultFib = 1;
    } else {
        resultFib = current + previous;
        previous = current;
        current = resultFib;
    }
}

console.log(`${nFib} → ${resultFib}`);