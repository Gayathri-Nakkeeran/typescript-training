
let userName: string = "User";
let isActive: boolean = true;
let score: number = 100;

let locked: boolean;

locked = true;
locked = false;

// @ts-expect-error
locked = "No";


let points: Array<number> = [10, 20, 30];
let marks: number[] = [85, 90, 95];

let mixedArray: (string | number | boolean)[] = ["John", true, "Jane", false, 99];

let names: string[];
let users: [string, number];

names = ["Alice", "Bob", "Charlie"];

// @ts-expect-error
users =  [34, "Alice"];

// [string, ...string[]] is a tuple type that requires at least one string
let userList: [string, ...string[]] = ["Alice", "Bob", "Charlie"];

// @ts-expect-error
userList = [];

type stringType = string;
let greeting: stringType = "Hello, TypeScript!";

/*******************************************************************************************************/


// Type inference
let isOnline = 1;
console.log(isOnline, typeof isOnline);

// @ts-expect-error
isOnline = false;

let play = 'Basketball';
// @ts-expect-error
play = true;
console.log(play, typeof play);

// @ts-expect-error
isOnline = "I dont know";
console.log(isOnline, typeof isOnline);


mixedArray = ["John", true, "Jane", false, "9"];
const itIsNumber = mixedArray.pop();
console.log(itIsNumber, typeof itIsNumber);


let favoriteNumber: number = itIsNumber as number + 10;
console.log(favoriteNumber, typeof favoriteNumber);
