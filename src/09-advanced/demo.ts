// Type Narrowing

//typeof operator

function normalizeAmount(amount: string | number) {
  if (typeof amount === "string") {
    // e.g. "100.50"
    return parseFloat(amount);
  }
  return amount;
}

// Usage
console.log(normalizeAmount("199.99")); // 199.99
console.log(normalizeAmount(250));      // 250


// in operator

type PhysicalProduct = { id: string; weight: number; ship: () => void };
type DigitalProduct  = { id: string; downloadUrl: string; deliver: () => void };

function fulfillOrder(item: PhysicalProduct | DigitalProduct) {
  if ("weight" in item) {
    // Narrowed → PhysicalProduct
    console.log("Shipping item:", item.id, "Weight:", item.weight);
    item.ship();
  } else {
    // Narrowed → DigitalProduct
    console.log("Delivering download:", item.downloadUrl);
    item.deliver();
  }
}


// instanceof operator

class CreditCardPayment {
  constructor(public cardNumber: string) {}
  charge(amount: number) {
    console.log(`Charging card ${this.cardNumber} amount $${amount}`);
  }
}

class BankTransferPayment {
  constructor(public email: string) {}
  transfer(amount: number) {
    console.log(`Transferring ${amount} to ${this.email}`);
  }
}

function processPayment(payment: CreditCardPayment | BankTransferPayment, amount: number) {
  if (payment instanceof CreditCardPayment) {
    payment.charge(amount);
  } else {
    payment.transfer(amount);
  }
}

// type predicate function

type Individual = { type: "individual"; ssn: string; name: string };
type Corporate  = { type: "corporate"; taxId: string; companyName: string };

function isCorporate(customer: Individual | Corporate): customer is Corporate {
  return customer.type === "corporate";
}

function runFraudCheck(customer: Individual | Corporate) {
  if (isCorporate(customer)) {
    console.log("Running corporate fraud check for:", customer.companyName);
  } else {
    console.log("Running personal fraud check for:", customer.name);
  }
}


// Discriminated Union

type Transaction =
  | { status: "pending"; id: string }
  | { status: "success"; id: string; receiptUrl: string }
  | { status: "failed"; id: string; reason: string };

function handleTransaction(tx: Transaction) {
  switch (tx.status) {
    case "pending":
      console.log(`Transaction ${tx.id} is pending...`);
      break;
    case "success":
      console.log(`Transaction ${tx.id} succeeded! Receipt: ${tx.receiptUrl}`);
      break;
    case "failed":
      console.log(`Transaction ${tx.id} failed due to: ${tx.reason}`);
      break;
  }
}

/* ----------------------------------------------------------------------------------- */

// Type Transformation Utilities

// Readonly Utility Type

type Order = {
  id: string;
  amount: number;
  status: "pending" | "paid" | "shipped";
};

function processOrder(order: Readonly<Order>) {
  // @ts-expect-error
  order.status = "paid"; //Error - can't modify
  console.log(`Processing order ${order.id} worth $${order.amount}`);
}

const myOrder: Order = { id: "O123", amount: 250, status: "pending" };
processOrder(myOrder);

// Partial Utility Type

type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

function updateCustomer(id: string, changes: Partial<Customer>) {
  console.log(`Updating ${id} with`, changes);
}

updateCustomer("C101", { email: "new@email.com" });


// Required Utility Type

type DraftCart = {
  productId?: string;
  quantity?: number;
};

function checkout(cart: Required<DraftCart>) {
  console.log(`Checking out product ${cart.productId} with qty ${cart.quantity}`);
}

checkout({ productId: "P101", quantity: 3 });


// Pick Utility Type

type User = {
  id: string;
  name: string;
  password: string;
  email: string;
};

type PublicUser = Pick<User, "id" | "name" | "email">;

const safeUser: PublicUser = {
  id: "U200",
  name: "Alice",
  email: "alice@email.com"
};


// Omit Utility Type

type Payment = {
  orderId: string;
  amount: number;
  cardNumber: string;
};

type SafePayment = Omit<Payment, "cardNumber">;

const paymentResponse: SafePayment = {
  orderId: "O555",
  amount: 999,
};


// Exclude Utility Type

type OrderStatus = "pending" | "paid" | "shipped" | "cancelled";

type ActiveOrderStatus = Exclude<OrderStatus, "cancelled">;

const status: ActiveOrderStatus = "paid";
// @ts-expect-error
const cancelledStatus: ActiveOrderStatus = "cancelled";


// Extract Utility Type

type OrderStatus1 = "pending" | "paid" | "shipped" | "cancelled";

type RefundableStatus = Extract<OrderStatus1, "pending" | "paid">;

const refundStatus: RefundableStatus = "paid";
// @ts-expect-error
const nonRefundableStatus: RefundableStatus = "shipped";


// Parameters Utility Type

function createInvoice(orderId: string, amount: number) {
  return { invoiceId: "INV123", orderId, amount };
}

type InvoiceParams = Parameters<typeof createInvoice>;

const args: InvoiceParams = ["O101", 500];
createInvoice(...args);


// ReturnType Utility Type

function fetchCustomer() {
  return { id: "C202", name: "John", balance: 1000 };
}

type CustomerResponse = ReturnType<typeof fetchCustomer>;

const customer: CustomerResponse = { id: "C202", name: "John", balance: 1000 };


// NoInfer Utility Type

// Have to know Generic Type


/* ----------------------------------------------------------------------------------- */

// Function Overloads

// Example 1: Generic vs Specific Types

type TransactionQ = { id: number; amount: number; type: "credit" | "debit" };

const transactions: TransactionQ[] = [
  { id: 1, amount: 100, type: "credit" },
  { id: 2, amount: 200, type: "debit" },
];

// Overload signatures
function fetchTransaction(id: 1): TransactionQ;
function fetchTransaction(id: number): TransactionQ | undefined;

// Implementation signature
function fetchTransaction(id: number): TransactionQ | undefined {
  return transactions.find((t) => t.id === id);
}

// Usage
const tx1 = fetchTransaction(1);   // Returns Transaction, known id
const tx2 = fetchTransaction(99);  // Returns Transaction | undefined



// Example 2: Optional Parameters vs Function Overloads

type UserQ = { name: string; email: string };
const userDB: UserQ[] = [{ name: "Alice", email: "alice@email.com" }];

// Function overloads

// Overload signatures
function getUserOverload(id: number): string;
function getUserOverload(id: number, includeEmail: true): UserQ;

// Implementation
function getUserOverload(id: number, includeEmail?: boolean): string | UserQ {
  const user = userDB[id] ?? { name: "Unknown", email: "" };
  return includeEmail ? user : user.name;
}

// Usage
const name1 = getUserOverload(0);
const full1 = getUserOverload(0, true);

// Optional parameters

function getUserOptional(id: number, includeEmail?: boolean): string | UserQ {
  const user = userDB[id] ?? { name: "Unknown", email: "" };
  return includeEmail ? user : user.name;
}

// Usage
const name2 = getUserOptional(0);
const full2 = getUserOptional(0, true);

// Example 3: Union Types VS Overloads

// Function overloads

type Product = { id: number; name: string; category: string };

const products: Product[] = [
  { id: 1, name: "Laptop A", category: "Electronics" },
  { id: 2, name: "Laptop B", category: "Electronics" },
  { id: 3, name: "Phone A", category: "Electronics" },
  { id: 4, name: "Shoes A", category: "Fashion" },
];

// Overload signatures
function getSimilarProductsOverload(productId: number): Product;
function getSimilarProductsOverload(category: string): Product[];

// Implementation
function getSimilarProductsOverload(param: number | string): Product | Product[] {
  if (typeof param === "number") {
    return products.find(p => p.id === param)!;
  } else {
    return products.filter(p => p.category === param);
  }
}

// Usage
const singleProduct = getSimilarProductsOverload(1);      // Product
const categoryProducts = getSimilarProductsOverload("Electronics"); // Product[]


// Union Types

type ProductQuery = 
  | { productId: number }
  | { category: string };

function getSimilarProductsUnion(query: ProductQuery): Product | Product[] {
  if ("productId" in query) {
    return products.find(p => p.id === query.productId)!;
  } else {
    return products.filter(p => p.category === query.category);
  }
}

// Usage
const singleProductU = getSimilarProductsUnion({ productId: 1 });    
const categoryProductsU = getSimilarProductsUnion({ category: "Electronics" });

