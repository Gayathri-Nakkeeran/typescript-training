var userT = { name: "Alice" };
var userI = { name: "Bob" };
var empI = { name: "Eve", salary: 5000 };
var empT = { name: "Tom", salary: 4000 };
var b = { height: 10, width: 20 };
var shape = { height: 10, width: 20 };
var value = "Hello";
var p = ["age", 30];
var Bird = /** @class */ (function () {
    function Bird() {
    }
    Bird.prototype.fly = function () {
        console.log("Bird is flying");
    };
    return Bird;
}());
var Fish = /** @class */ (function () {
    function Fish() {
    }
    Fish.prototype.swim = function () {
        console.log("Fish is swimming");
    };
    return Fish;
}());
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
printColor('yellow');
var direction = "up";
/*******************************************************************************************************/
var arr = ["x", "y", "z"];
var val = arr[0];
val = "hello";
console.log(val);
/*******************************************************************************************************/
var obj1 = { x: 10, y: 20 };
var value1 = obj1.x;
console.log(typeof value1); // number
