//ques 6
type Order = {
  id: number;
  customer: string;
  items: string[]; 
  status: "pending" | "shipped" | "delivered"; 
};

const defaultOrder:Order = {
  id: 0,
  customer: "John",
  items: [],
  status: "pending"
};

function createOrder(customer: string, items : string[]): Order {
  return { ...defaultOrder, id: Date.now(), customer, items };
}

function updateOrder(order:Order, updates:Partial<Order>) {
  return { ...order, ...updates };
}

function getOrderSummary(order: Readonly<Order>) {
  return `${order.customer} - ${order.status}: ${order.items.length} items`;
}

const newOrder = createOrder("Sara", ["pen", "notebook"]);
const updatedOrder = updateOrder(newOrder, { status: "shipped" });

console.log(getOrderSummary(updatedOrder)); 