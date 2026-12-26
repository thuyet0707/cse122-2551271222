// Bài 17: kiểm tra dữ liệu biểu mẫu (client-side validation)
const frm = document.getElementById("frmDangKy");
const oHoTen = document.getElementById("hoTen");
const oEmail = document.getElementById("email");
const oMatKhau = document.getElementById("matKhau");
const oXacNhan = document.getElementById("xacNhan");

const tbHoTen = document.getElementById("tbHoTen");
const tbEmail = document.getElementById("tbEmail");
const tbMatKhau = document.getElementById("tbMatKhau");
const tbXacNhan = document.getElementById("tbXacNhan");
const oThongBaoThanhCong = document.getElementById("tbThanhCong");

// Biểu thức chính quy kiểm tra định dạng email
const mauEmail = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function hienThi(o, tb, hopLe, thongBao) {
    o.classList.remove("loi", "ok");
    tb.classList.remove("loi", "ok");

    o.setAttribute("aria-invalid", hopLe ? "false" : "true");

    if (hopLe) {
        o.classList.add("ok");
        tb.classList.add("ok");
        tb.textContent = "✓ Hợp lệ";
    } else {
        o.classList.add("loi");
        tb.classList.add("loi");
        tb.textContent = "✗ " + thongBao;
    }
    return hopLe;
}

function kiemTraHoTen() {
    const gt = oHoTen.value.trim();
    if (gt === "") {
        return hienThi(oHoTen, tbHoTen, false, "Họ và tên không được để trống");
    }
    if (gt.length < 2) {
        return hienThi(oHoTen, tbHoTen, false, "Họ và tên phải có tối thiểu 2 ký tự");
    }
    return hienThi(oHoTen, tbHoTen, true);
}

function kiemTraEmail() {
    const gt = oEmail.value.trim();
    if (gt === "") {
        return hienThi(oEmail, tbEmail, false, "Email không được để trống");
    }
    if (!mauEmail.test(gt)) {
        return hienThi(oEmail, tbEmail, false, "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)");
    }
    return hienThi(oEmail, tbEmail, true);
}

function kiemTraMatKhau() {
    const gt = oMatKhau.value;
    if (gt === "") {
        return hienThi(oMatKhau, tbMatKhau, false, "Mật khẩu không được để trống");
    }
    if (gt.length < 6) {
        return hienThi(oMatKhau, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return hienThi(oMatKhau, tbMatKhau, true);
}

function kiemTraXacNhan() {
    const gt = oXacNhan.value;
    if (gt === "") {
        return hienThi(oXacNhan, tbXacNhan, false, "Vui lòng nhập lại mật khẩu");
    }
    if (gt !== oMatKhau.value) {
        return hienThi(oXacNhan, tbXacNhan, false, "Mật khẩu nhập lại không khớp");
    }
    return hienThi(oXacNhan, tbXacNhan, true);
}

// Kiểm tra ngay khi người dùng gõ sửa
oHoTen.addEventListener("input", kiemTraHoTen);
oEmail.addEventListener("input", kiemTraEmail);
oMatKhau.addEventListener("input", function () {
    kiemTraMatKhau();
    if (oXacNhan.value !== "") {
        kiemTraXacNhan();
    }
});
oXacNhan.addEventListener("input", kiemTraXacNhan);

// Kiểm tra toàn bộ khi bấm nút Đăng ký
frm.addEventListener("submit", function (e) {
    e.preventDefault();

    const kq1 = kiemTraHoTen();
    const kq2 = kiemTraEmail();
    const kq3 = kiemTraMatKhau();
    const kq4 = kiemTraXacNhan();

    if (kq1 && kq2 && kq3 && kq4) {
        oThongBaoThanhCong.hidden = false;
        oThongBaoThanhCong.textContent = "✓ Đăng ký thành công! Thông tin của bạn đã được ghi nhận.";
        frm.reset();
        [oHoTen, oEmail, oMatKhau, oXacNhan].forEach(function (o) {
            o.classList.remove("loi", "ok");
        });
        [tbHoTen, tbEmail, tbMatKhau, tbXacNhan].forEach(function (tb) {
            tb.className = "tb";
            tb.textContent = "";
        });
    }
});
