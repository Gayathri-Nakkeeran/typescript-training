// Literal Types in TypeScript

let greeting: "hello" = "hello";
// @ts-expect-error
greeting = "hi"; // error


let direction: "left" | "right" | "up" | "down" | "";
direction = "";  // ok
direction = "down";  // ok


type UserRole = "admin" | "user" | "guest";
let role: UserRole;
role = "admin";  // ok
// @ts-expect-error
role = "superuser"; // error


// as const in TypeScript

let greetingWithoutDuplicates = "hello" as const; // "hello" is a literal type
// @ts-expect-error
greetingWithoutDuplicates = "hi"; // error


/*******************************************************************************************************/


interface Car {
  make: string;
  model: string;
  year: number;
  price?: number; // optional property
}


const myCar: Car = {
  make: "Toyota",
  model: "Corolla",
  year: 2020,
};

// @ts-expect-error
const myCarPrice: number = myCar.price;

const myCarPriceWithoutErr: number | undefined = myCar.price;

const myCarWithPriceWithConst: number = myCar.price as number;



const statusOptionsWithConst = ["admin", "user", "guest"];
let status = ["admin", "user", "guest"] as const;

let user1Status = statusOptionsWithConst[0]; // "admin"
let status1 = status[0]; // "admin"
status1 = "user"; // ok

user1Status = "guest";


let UserStatus: "admin" | "user" | "guest";

let user2Status = "guest";
user2Status = "admin"; // ok
