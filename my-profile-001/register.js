const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");

function showFormMessage(message, type) {
    registerMessage.textContent = message;
    registerMessage.className = "form-message " + type;
}

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const phone = document.getElementById("phone").value.trim();
        const birthDate = document.getElementById("birthDate").value;
        const selectedGender = document.querySelector('input[name="gender"]:checked');
        const selectedHobbies = Array.from(
            document.querySelectorAll('input[name="hobbies"]:checked')
        ).map((item) => item.value);
        const education = document.getElementById("education").value;

        if (!fullName || !email || !password || !phone || !birthDate || !selectedGender || !education) {
            showFormMessage("กรุณากรอกและเลือกข้อมูลที่จำเป็นให้ครบถ้วน", "error");
            return;
        }

        if (password.length < 6) {
            showFormMessage("รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร", "error");
            return;
        }

        if (selectedHobbies.length === 0) {
            showFormMessage("กรุณาเลือกงานอดิเรกอย่างน้อย 1 รายการ", "error");
            return;
        }

        showFormMessage(
            "สมัครสมาชิกสำเร็จ! ยินดีต้อนรับคุณ " +
                fullName +
                " | เพศ: " +
                selectedGender.value +
                " | ระดับการศึกษา: " +
                education +
                " | งานอดิเรก: " +
                selectedHobbies.join(", "),
            "success"
        );
        registerForm.reset();
    });

    registerForm.addEventListener("reset", function () {
        registerMessage.textContent = "";
        registerMessage.className = "form-message";
    });
}
