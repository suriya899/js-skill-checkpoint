// Question #1: Inventory Management

const inventory = {
  apple: { price: 35, quantity: 100 },
  banana: { price: 10, quantity: 50 },
};

// เริ่มเขียนโค้ดตรงนี้

inventory.apple.quantity = 200;
// แก้ไขจำนวนสินค้า Apple ผ่าน dot notation

inventory.orange = {price: 20, quantity: 300}
// เพิ่มผลไม้ชนิดใหม่ (orange) ด้วยการสร้าง key-value pair ใหม่ใน object

let totalValue = 0; 
//ประกาศตัวแปร totalValue เพื่อเก็บผลรวมมูลค่าของ inventory เริ่มต้นที่ 0


for (let fruit in inventory){

  let item = inventory[fruit]; 

  totalValue = totalValue + (item.price * item.quantity);

}
//ใช้ for-in loop เพื่อวนทุก key ใน inventory
// - ดึง object ของผลไม้แต่ละชนิดเก็บในตัวแปร item
// - คำนวณมูลค่าแต่ละชนิด (price × quantity) แล้วบวกเข้ากับ totalValue


console.log(`Total inventory value: ${totalValue} baht`)
//แสดงผล totalValue ด้วย console.log()