// TODO: Create an array called numbers with values 1 through 5 
let numbers = [1, 2, 3, 4, 5];
// TODO: Write a for loop that prints each number in the array 
for (let initialExpression = 0; initialExpression < numbers.length; initialExpression++) {
    console.log(numbers[initialExpression]);
}
// TODO: Write a while loop that counts down from 5 to 1 
let count = 5;
while (count >= 1) {
    console.log(count);
    count--;
}
// TODO: Create a loop that prints only even numbers from the numbers array
for (let initialExpression = 0; initialExpression < numbers.length; initialExpression++) {
    if (numbers[initialExpression] % 2===0) {
        console.log(numbers[initialExpression]);
    }
} 
// TODO: Create a loop that calculates the sum of all numbers in the array 
let sum = 0; 
for (let initialExpression = 0; initialExpression <numbers.length; initialExpression++) {
    sum += numbers[initialExpression];
}
console.log("Sum:", sum);