// Question 3: User Authentication

function authenticateUser(username, password) {
  const validUsername = "user123";
  const validPassword = "securepass";

  // เริ่มเขียนโค้ดตรงนี้

return username === validUsername && password === validPassword ?
`Login successful.`:
`Login failed. Please check your username and password.`;
}

// ใช้ Ternary Operator ตรวจสอบเงื่อนไขในบรรทัดเดียว
// ให้ return ค่าที่ตรวจสอบว่า username กับ password ที่ส่งเข้ามา (arguments) ตรงกับค่าที่กำหนดหรือไม่
// ใช้เครื่องหมาย === ในการเปรียบเทียบแต่ละคู่ และใช้ && เชื่อมทั้งสองเงื่อนไขเข้าด้วยกัน
// ถ้าเงื่อนไขเป็น true จะคืนข้อความ "Login successful."
// แต่ถ้าเป็น false จะคืนข้อความ "Login failed. Please check your username and password."

// ตัวอย่างการใช้งาน
const username1 = "user123";
const password1 = "securepass";

const username2 = "guest";
const password2 = "password123";

console.log(authenticateUser(username1, password1)); // Login successful.
console.log(authenticateUser(username2, password2)); // Login failed. Please check your username and password.
