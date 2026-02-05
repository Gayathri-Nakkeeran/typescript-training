// Quiz
var obj = { a: 1 };
function getID(id) {
    if (typeof id === 'string')
        return id;
    return id.toString();
}
console.log(getID(42));
function printColor(c) {
    console.log(c);
}
// @ts-expect-error
printColor('yellow');
var direction = "up";
/*******************************************************************************************************/
var arr = ["x", "y", "z"];
// @ts-expect-error
var val = arr[0];
val = "hello";
console.log(val);
/*******************************************************************************************************/
var obj1 = { x: 10, y: 20 };
var value1 = obj1.x;
console.log(typeof value1);
function isExpensive(car) {
    return car.price > 50000;
}
var c = { make: "Toyota" };
console.log(isExpensive(c));
/*******************************************************************************************************/
var constObject = { x: 10, y: 20 };
var value = constObject.x;
/*******************************************************************************************************/
function combine(a, b) {
    return a + b;
}
console.log(combine(1, "2"));
