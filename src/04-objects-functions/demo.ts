
// function printProduct(p) {
//   console.log(`${p.name} - $${p.price}`);
// }

function printProductInstant(p: { id: number; name: string; price: number; }): void {
  console.log(`${p.name} - $${p.price}`);
}


printProductInstant({ id: 1, name: "Laptop", price: 999 });

// type Product = {
//   id: number;
//   name: string;
//   price: number;
//   description?: string; // optional property
// };

function printProduct(p: Product): void {
  console.log(`${p.name} - $${p.price}`);
  if (p.description) {
    console.log(p.description);
  }
}

const prod1: Product = { id: 1, name: "Laptop", price: 999 };
printProduct(prod1);

const prod2: Product = { id: 2, name: "Mouse", price: 25, description: "Wireless mouse" };
printProduct(prod2);


const device = { id: 1, name: "Smartphone", price: 699 };

const device1: { id: number; name: string; price: number; } = { id: 1, name: "Smartphone", price: 699 };


let hiivariable:string = "hiiii"


type Product = {id: number, name: string, price: number }

let productVariable: Product = {id: 1, name: "Smartphone", price: 699 }
