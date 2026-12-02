const greetingBtn = document.getElementById('greetingBtn');
const greetingMessage = document.getElementById('greetingMessage');
greetingBtn.addEventListener('click' , function () { 
    greetingMessage.textContent= "สวัสดีค่ะ ยินดีที่ได้รู้จัก!";
 })

// ส่วนที่ 1 ระบบข้อความต้อนรับผู้เข้าชม

let visitorName = prompt("กรุณากรอกชื่อของคุณ");

if (visitorName == null || visitorName.trim() === "") {
    visitorName = "ผู้เยี่ยมชม";
}

document.getElementById("welcomeMessage").innerHTML =
    "ยินดีต้อนรับคุณ " + visitorName +
    " เข้าสู่เว็บไซต์ Portfolio ของฉัน";


// ส่วนที่ 2 ระบบประมาณค่าบริการพัฒนาเว็บไซต์

function calculateCost() {

    // รับจำนวนหน้าจากผู้ใช้งาน
    let page = prompt("กรุณากรอกจำนวนหน้าที่ต้องการ");

    // แปลงข้อมูลเป็นตัวเลข
    let numberPage = Number(page);

    // ตรวจสอบข้อมูล
    if (page === null || page.trim() === "" ||
        !Number.isInteger(numberPage) || numberPage <= 0) {

        document.getElementById("result").innerHTML =
            "กรุณากรอกจำนวนหน้าเป็นจำนวนเต็มมากกว่า 0";

    } else {

        // กำหนดราคาหน้าละ 500 บาท
        let price = 500;

        // คำนวณค่าบริการทั้งหมด
        let total = numberPage * price;

        // แสดงผลลัพธ์
        document.getElementById("result").innerHTML =
            "จำนวนหน้าที่ต้องการ: " + numberPage + " หน้า<br>" +
            "ค่าบริการหน้าละ: 500 บาท<br>" +
            "ค่าบริการรวมทั้งหมด: " + total.toLocaleString("th-TH") + " บาท";
    }
}

