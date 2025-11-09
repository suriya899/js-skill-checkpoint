// Question #7: Array Merging

const firstProductList = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Smartphone", price: 700 },
];

const secondProductList = [
  { id: 3, name: "Tablet", price: 500 },
  { id: 4, name: "Headphones", price: 150 },
];

// เริ่มเขียนโค้ดตรงนี้
const newProductList = [...firstProductList, ...secondProductList];

// ประกาศ newProductList เพื่อเก็บผลลัพธ์ของการรวม Array
//ใช้ spread Operator รวมหลายๆ array เป็น array เดียว [..., ...]

console.log(newProductList)
//ใช้ console.log แสดงผลการรวม array 