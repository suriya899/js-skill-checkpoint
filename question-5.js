// Question 5: Calculating Total Price in User's Cart

function calculateTotalPrice(cart) {
  // เริ่มเขียนโค้ดตรงนี้
  let totalSum = cart.reduce(function(accumulator,item){
    return accumulator + (item.price * item.quantity)
  },0)
  return totalSum
}
// ประกาศ totalSum เพื่อเก็บผลรวมของราคาสินค้าในตะกร้า
// ใช้ array.reduce() รวมค่าต่างๆ ภายใน   array เป็นค่าเดียว  
// โดยมี callback function ภายใน reduce() รับพารามิเตอร์ 2 ตัว -accumulator ใช้สะสมผลรวมการคำนวนในแต่ละครั้ง - item : object ใน array นั้น 
// ใน callback จะนำ item.price * item.quantity มาบวกสะสมกับ accumulator
// กำหนด initialValue เป็น 0 เพื่อกำหนดค่าเริ่มต้นของ accumulator ไว้ก่อนเริ่มสะสม
// สุดท้าย return totalSum ออกไปเป็นผลรวมทั้งหมด

// ตัวอย่างการใช้งาน

const cart = [
  { name: "apple", price: 10, quantity: 2 },
  { name: "banana", price: 15, quantity: 1 },
  { name: "orange", price: 5, quantity: 3 },
];

console.log(calculateTotalPrice(cart)); // ผลลัพธ์จากการ Execute ตัว Function จะต้องได้: 50
