/**
 * @author Brayden Thistle
 * @version 1.0.0
 * @date 2025-12-31
 * @fileoverview this program calculates the total of a range of integers given by the user
 */

//start and end integers outside the the range
const StartInteger = Number(prompt("Please enter an integer for the start of the range:"));
const EndInteger = Number(prompt("Please enter and integer for the end of the range:"));

//variables for inside and outside totals aswell as the InsideIntegers
const outsidetotal = StartInteger + EndInteger;
let insidetotal = 0;
let InsideIntegers: number;

//do-while loop.
do {
  InsideIntegers = Number(prompt("Enter an integer or (0) to end"));
  if (InsideIntegers !== 0) {
    if (InsideIntegers >= StartInteger && InsideIntegers <= EndInteger) {
      insidetotal += InsideIntegers;
    }
  }
} while (InsideIntegers !== 0);
//output
console.log(`The sum of the integers inside the range is ${insidetotal}`);
console.log(`The sum of the integers outside the range is ${outsidetotal}`);

console.log("\nDone");