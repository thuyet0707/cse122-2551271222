// Bài 26: xử lý gửi biểu mẫu đăng ký CLB
const frm = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

frm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Kiểm tra các trường bắt buộc (required) của trình duyệt
    if (!frm.checkValidity()) {
        frm.reportValidity();
        return;
    }

    const hoTen = document.getElementById("hoTen").value.trim();
    const maSv = document.getElementById("maSv").value.trim();
    const lop = document.getElementById("lop").value;
    const kyNang = document.querySelector('input[name="kn"]:checked').value;

    ketQua.textContent = "Đăng ký thành công: " + hoTen + " (" + maSv + " - " + lop + ") | Kỹ năng: " + kyNang;
    ketQua.classList.remove("d-none");
});

// Bấm "Nhập lại" thì ẩn hộp thông báo
frm.addEventListener("reset", function () {
    ketQua.classList.add("d-none");
    ketQua.textContent = "";
});
