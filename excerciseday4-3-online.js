// Write a code to find the sum of the numbers 1 to N
// - Example: 5 → 1 + 2 + 3 + 4 + 5 = 15
// - Example: 3 → 1 + 2 + 3 = 6

const N = 5;
let sumLoop = 0;
let processString = "";

for (let i = 1; i <= N; i++) {
    sumLoop += i; 
    
    processString += i;
    
    if (i < N) {
        processString += "+";
    }
}

console.log(`${processString} = ${sumLoop}`);

