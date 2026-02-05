// This is typescript file demonstrating the configurations tsconfig.json

interface Employee {
  name: string;
  age: number;
  position: string;
  rating: number;
}

const employee1: Employee = {name: "John", age: 30, position: "Developer", rating: 4.5};
const employee2: Employee = {name: "Jane", age: 25, position: "Designer", rating: 3.8};


// noImplicitAny, noUnusedLocals, noUnusedParameters
// These options ensure that variables, parameters, and return types must have an explicit type annotation.
// It helps catch potential bugs where TypeScript infers the type as 'any', which can
function isGoodEmployee(employee: Employee, ratingThreshold?: number) {
  let isGood = employee.rating > 4;
  if (employee.rating > 4) {
    return true;
    // @ts-expect-error
    console.log('This employee is good');
  }
}

console.log(isGoodEmployee(employee1)); // true


// strictNullChecks
// This option ensures that variables cannot be assigned null or undefined unless explicitly allowed.
// It helps catch potential null reference errors at compile time.
let instrument: "string" | null;
instrument = null;
// @ts-expect-error
console.log(instrument.length); // Error: Object is possibly 'null'


// NoFallthroughCasesInSwitch
// This option prevents fallthrough cases in switch statements, ensuring that each case must end with a break, return, or throw statement.
// It helps catch potential bugs where a case falls through to the next case unintentionally.
let i = 1;
switch (i) {
  case 1:
    console.log("Kora is a type of traditional Indian music.");
    break;
  case 2:
    console.log("Sitar is a stringed musical instrument.");
  default:
    console.log("Unknown instrument");
}

// No Implicit Any
// This option ensures that variables, parameters, and return types must have an explicit type annotation.
// It helps catch potential bugs where TypeScript infers the type as 'any', which can lead to runtime errors.

// @ts-expect-error
function addNumbers(x, y) {
  return x + y;
}
console.log(addNumbers(2, "33"));