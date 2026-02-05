// // any – disables type checking
// const randomValue: any = true;


// randomValue.toUpperCase(); // possible runtime error if not string

// console.log('boolean to uppercase:', randomValue.toUpperCase()); // Error at runtime

// // unknown – safer alternative to any
// let input: unknown = "Hello world";

// console.log(input.toUpperCase()); // Error: Object is of type 'unknown'
// if (typeof input === "string") {
//   console.log(input.toUpperCase());
// }

// // never – for functions that never return
// function throwError(message: string): never {
//   throw new Error(message);
// }

// // void – no return value
// function logInfo(message: string): void {
//   console.log(`INFO: ${message}`);
// }

// // function logInfo(message) {
// //   console.log(message)
// // }

function sayHello(): void {
  console.log('hello');
}

console.log('hello');
sayHello();
console.log('I am blahhh')
