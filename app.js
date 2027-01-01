const products = [
    { id: 1, name: "Wireless Mouse", price: 1500, category: "Accessories", inStock: true },
    { id: 2, name: "Keyboard", price: 2500, category: "Accessories", inStock: true },
    { id: 3, name: "Monitor", price: 28000, category: "Electronics", inStock: false },
    { id: 4, name: "USB Flash Drive", price: 1200, category: "Storage", inStock: false },
    { id: 5, name: "Headphones", price: 4500, category: "Electronics", inStock: true }
];

const electronics = products.filter(
    ({ id }) => id === 3
);
console.log(electronics); 
console.log(electronics?.name)
