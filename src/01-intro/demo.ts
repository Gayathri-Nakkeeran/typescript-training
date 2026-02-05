// Demo File - 1 (Introduction to TypeScript)


function addNumbers(x, y) {
  return x + y;
}
console.log(addNumbers(2, "33"));



// TypeScript example - type safety
function addNumbersSafely(a: number, b: number): number {
  return a + b;
}
console.log(addNumbersSafely(2, "9")); // 5


console.log(addNumbersSafely(2, "3"));