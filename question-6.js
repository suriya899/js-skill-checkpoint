// Question #6: Calculating Total Price in User's Cart

function filterInStockProducts(products) {
  // เริ่มเขียนโค้ดตรงนี้

  return products.filter(function(item){
    return item.quantity > 0
  })
}
// ใช้ array.filter ในการกรองรายการสินค้าในสต๊อกสินค้า
// ภายใน .filter ใช้ฟังก์ชันตรวจสอบแต่ละ object ใน array 
// โดย return เฉพาะสินค้าที่มี quantity มากกว่า 0 ชิ้น 


// ตัวอย่างการใช้งาน
const products = [
  { name: "apple", quantity: 2 },
  { name: "banana", quantity: 0 },
  { name: "orange", quantity: 5 },
];

console.log(filterInStockProducts(products));
// ผลลัพธ์ที่ได้จากการ Execute Function คือ
// [{ name: "apple", quantity: 2 }, { name: "orange", quantity: 5 }]
