// any – disables type checking
var randomValue = true;
randomValue.toUpperCase(); // possible runtime error if not string
console.log('boolean to uppercase:', randomValue.toUpperCase()); // Error at runtime
// unknown – safer alternative to any
var input = "Hello world";
// @ts-expect-error
console.log(input.toUpperCase()); // Error: Object is of type 'unknown'
if (typeof input === "string") {
    console.log(input.toUpperCase());
}
// never – for functions that never return
function throwError(message) {
    throw new Error(message);
}
// void – no return value
function logInfo(message) {
    console.log("INFO: ".concat(message));
}
