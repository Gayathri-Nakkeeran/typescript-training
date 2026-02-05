
// 1. Basic shape definition
type UserT = {
  name: string;
};

interface UserInter {
  name: string;
}

interface EmployeeII {
  salary: number;
  name: string
}

const userT: UserT = { name: "Alice" };

const userI: UserInter = { name: "Bob" };



// 2. Extension vs Intersection
interface EmployeeI extends UserI {
  salary: number;
}

type EmployeeT = UserT & EmployeeI

const empI: EmployeeI = { name: "Eve", salary: 5000 };
const empT: EmployeeT = { name: "Tom", salary: 4000 };


// 3. Declaration merging (only for interfaces)
interface Box {
  height: number;
}
interface Box {
  width?: number;
}
const b: Box = { height: 10, width: 20 };


type BoxT = { height: number };

let BoxTObject: BoxT = { height: 78 }; // Error: Duplicate identifier 'BoxT'


interface Square {
  height: number;
}
interface Square {
  height: number;
  width: number;
}
const shape: Square = { height: 10, width: 20 };


// 4. Union and Tuple (only with type)
type stringOrNumber = string | number;
const value: stringOrNumber = "Hello";



type Pair = [string, number];
const p: Pair = ["age", 30];


// 5. Classes implementing contracts
interface Flyable {
  fly(): void;
}

type Swimmable = {
  swim(): void;
};

class Bird implements Flyable {
  fly() {
    console.log("Bird is flying");
  }
}

class Fish extends Bird implements Swimmable {
  swim() {
    console.log("Fish is swimming");
  }
  fly() {
    
  }
}

function addNumbers(a: number, b: number, c?: number): number {
  return a + b + (c || 0);
  // if (c !== undefined) {
  //   return a + b + c;
  // }
  // return a + b;
}
