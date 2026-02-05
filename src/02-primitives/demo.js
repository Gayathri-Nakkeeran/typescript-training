var userName = "User";
var isActive = true;
var score = 100;
var locked;
locked = true;
locked = false;
// @ts-expect-error
locked = "No";
var points = [10, 20, 30];
var marks = [85, 90, 95];
var mixedArray = ["John", true, "Jane", false, 99];
var names;
var users;
names = ["Alice", "Bob", "Charlie"];
// @ts-expect-error
users = [34, "Alice"];
// [string, ...string[]] is a tuple type that requires at least one string
var userList = ["Alice", "Bob", "Charlie"];
// @ts-expect-error
userList = [];
var greeting = "Hello, TypeScript!";
/*******************************************************************************************************/
// Type inference
var isOnline = 1;
console.log(isOnline, typeof isOnline);
var play = 'Basketball';
// @ts-expect-error
play = true;
console.log(play, typeof play);
// @ts-expect-error
isOnline = "I dont know";
console.log(isOnline, typeof isOnline);
mixedArray = ["John", true, "Jane", false, ["Nested", "Array"]];
var itIsNumber = mixedArray.pop();
console.log(itIsNumber, typeof itIsNumber);
var favoriteNumber = itIsNumber + 10;
console.log(favoriteNumber, typeof favoriteNumber);
