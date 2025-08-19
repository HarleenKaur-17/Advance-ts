//ques 4
interface Product{
    name: string;
    price: number;
}

const products = [
  { name: "Pen", price: 12 },
  { name: "Laptop", price: 1200 },
];

function getProductNames(items :Product[]) : string[] {
    return items.map((item) => item.name);
}

const names = getProductNames(products);
console.log(names); 
