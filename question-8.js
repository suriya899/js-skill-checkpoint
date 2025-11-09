// Question #8: Fetching User List from Server

// เริ่มเขียนโค้ดตรงนี้

async function getData(){
    try{
        const response = await fetch ("https://jsonplaceholder.typicode.com/users");
        const data = await response.json()
        const newUsers =  data.map(function(user){
            return user.name
        })
        console.log(newUsers)
        }  
    catch (error){
        console.log(`"เกิดข้อผิดพลาด : "${error}`)
    }
}

getData()

// ใช้การทำงานแบบ async/await เพื่อควบคุมลำดับการทำงานแบบต่อเนื่อง  asynchronous
//กำหนดให้ getData เป็นฟังก์ชั่นแบบ async เพื่อให้ใช้ await ด้านในได้
// ใช้ try... catch เพื่อจัดการ error ที่อาจเกิดระหว่าง fetch หรือการแปลงข้อมูล
// ภายใน try
// - declare response แล้ว รอ การทำงานของ fetch ให้เสร็จก่อน (ด้วย await)
// - fetch เสร็จ ได้ response กลับมา เอาไปแปลงข้อมูล ใช้ .json() เก็บใน data
// - .map ข้อมูลใน data สร้าง array ใหม่ (newUser) ที่มีเฉพาะชื่อของ user
// - แสดงผลด้วย console.log()
// ถ้ามีข้อผิดพลาดในขั้นตอน จะเข้า catch และแสดงข้อความ error

