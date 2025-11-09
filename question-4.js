// Question 4: Shipping Cost Calculator

function calculateShippingCost(orderTotal) {
  // เริ่มเขียนโค้ดที่นี่

   if (orderTotal > 4000){
    return  `Shipping is free.`
  }
  else if(orderTotal > 2000){
    return `Shipping cost is 250 Baht.`
  }
  else{
    return `Shipping cost is 500 Baht.`
  }
}
//ส่งค่าพารามิเตอร์ orderTotal เข้ามาเพื่อตรวจสอบเงื่อนไขราคาสินค้า
// ใช้ if - else ตรวจสอบแต่ละช่วงราคา
// ค่าทีส่งเข้ามาก็จะถูกเปรียบเทียบกับเงื่อนไขใน if - else 
// ตรงที่เงื่อนไขไหนก็จะให้ return ค่าส่งออกไป

// เมื่อเรียก calculateShippingCost(150) ค่าที่ส่งคือ 150 ไปเทียบ orderTotal > 4000 ไม่ผ่าน ไป else -if orderTotal > 2000
// ไม่ผ่าน ไปที่ else ผ่าน แล้วจึง return ออกมา

// ตัวอย่างการใช้งาน
const orderTotal1 = 6000;
const orderTotal2 = 3000;
const orderTotal3 = 150;

console.log(calculateShippingCost(orderTotal1)); // "Shipping is free."
console.log(calculateShippingCost(orderTotal2)); // "Shipping cost is 250 Baht."
console.log(calculateShippingCost(orderTotal3)); // "Shipping cost is 500 Baht."
