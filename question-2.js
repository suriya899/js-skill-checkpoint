// Question #2: User Task List

const userTaskList = [
  { id: 1, task: "Buy groceries" },
  { id: 2, task: "Finish homework" },
  { id: 3, task: "Call mom" },
  { id: 4, task: "Wash dishes" },
];

// เริ่มเขียนโค้ดตรงนี้

userTaskList.push({id: 5,task: "Walk the dog"});
// เพิ่ม task ใหม่ ใช้ array.push() เพื่อเพิ่ม Object ให้อยู่ลำดับสุดท้ายใน array //

// let taskEdit = userTaskList.find(item => item.id === 4);
// taskEdit.task ="Go to the gym"

let taskEdit = userTaskList.find(function(item){
  return item.id === 4})
taskEdit.task ="Go to the gym"

// ประกาศตัวแปร taskEdit เพื่อใช้เก็บค่า object ที่หาเจอ
// userTaskList เป็น array ของ object มี key ชื่อ id และ task
// ใช้ Array.find() วนลูปดูสมาชิกแต่ละตัว ใน array หา id ที่ 4 
// ในแต่ละรอบจะส่ง element ปัจจุบันเข้าไปใน callback function (function(item){ return item.id === 4 })
// เมื่อเจอ element ที่ทำให้เงื่อนไขเป็น true ครั้งแรก .find()จะหยุด แล้วคืนค่า object นั้นออกมา
// เข้าถึง object (taskEdit) โดยใช้ dot notation เข้าถึง property task แล้วแก้เป็น "Go to the gym"


userTaskList.pop()
// ใช้ Array.pop() เพื่อลบ object สุดท้าย ใน array ออก

console.log(userTaskList[userTaskList.length - 1]);
// ใช้ console.log เพื่อแสดงผล object สุดท้าย ใน array
// userTaskList.length คืนค่าจำนวนสมาชิกทั้งหมดใน array
// ช้ [userTaskList.length - 1] คือการเข้าถึง element สุดท้าย โดยไม่ต้องระบุ index ตรง ๆ