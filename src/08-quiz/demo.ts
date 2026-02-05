// Quiz

type AB = { a: number } & { b?: string };
const obj: AB = { a: 1 };

/*******************************************************************************************************/


type ID = number | string;

function getID(id: ID): string {
  if (typeof id === 'string') return id;
  return id.toString();
}
console.log(getID(42));

/*******************************************************************************************************/


type Color = 'red' | 'green' | 'blue';
function printColor(c: Color) {
  console.log(c);
}
// @ts-expect-error
printColor('yellow');

/*******************************************************************************************************/


type Direction = "up" | "down" | "left" | "right";
let direction: Direction = "up";


/*******************************************************************************************************/


const arr = ["x", "y", "z"];
// @ts-expect-error
let val: string = arr[0];
val = "hello";
console.log(val);

/*******************************************************************************************************/


const obj1 = { x: 10, y: 20 } as const;
let value1 = obj1.x;
console.log(typeof value1);

/*******************************************************************************************************/


interface Car {
  make: string;
  price?: number;
}
function isExpensive(car: Car): boolean {
  return car.price > 50000;
}
let c: Car = { make: "Toyota" };
console.log(isExpensive(c));


/*******************************************************************************************************/


const constObject = { x: 10, y: 20 } as const;
let value = constObject.x;

/*******************************************************************************************************/


function combine(a: number | string, b: number | string) {
  return a + b;
}
console.log(combine(1, "2"));


/*******************************************************************************************************/


const numArray = [10, 20] as const;
let result = numArray[0] + numArray[1];

/*******************************************************************************************************/


const mixed = [[1, 2], [1, 2, 3, 4], ["apple"]];

/*******************************************************************************************************/


type Status = "success" | "error" | boolean;

let flag: Status;

flag = true;      
flag = "error";   
flag = false;    
flag = "pending"; 