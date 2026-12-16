const oNam = document.getElementById("o-nam");
const oThang = document.getElementById("o-thang");
const oNgay = document.getElementById("o-ngay");
const oThu = document.getElementById("o-thu");
const loiChao = document.getElementById("loi-chao");
const formLich = document.getElementById("form-lich");

// Bộ định dạng thứ trong tuần theo tiếng Việt
const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

// In lịch theo bộ ba Ngày - Tháng - Năm
function inLich(ngay, thang, nam) {
    const ngayThang = new Date(nam, thang - 1, ngay);

    oNam.textContent = nam;
    oThang.textContent = "Tháng " + thang;
    oNgay.textContent = ngay;

    // Viết hoa chữ cái đầu: "thứ năm" -> "Thứ Năm"
    const tenThu = dinhDangThu.format(ngayThang);
    oThu.textContent = tenThu.charAt(0).toUpperCase() + tenThu.slice(1);
}

// Lời chào lấy theo giờ thực tế của máy tính
function inLoiChao() {
    const gio = new Date().getHours();
    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng!";
    } else if (gio <= 17) {
        loiChao.textContent = "Chào buổi chiều!";
    } else {
        loiChao.textContent = "Chào buổi tối!";
    }
}

// Bắt sự kiện submit và chặn tải lại trang
formLich.addEventListener("submit", function (event) {
    event.preventDefault();

    const ngay = parseInt(document.getElementById("ngay").value, 10);
    const thang = parseInt(document.getElementById("thang").value, 10);
    const nam = parseInt(document.getElementById("nam").value, 10);

    if (!ngay || !thang || !nam) {
        return;
    }
    inLich(ngay, thang, nam);
});

// Khởi động: hôm nay + lời chào hiện tại
(function khoiDong() {
    const homNay = new Date();
    const ngay = homNay.getDate();
    const thang = homNay.getMonth() + 1;
    const nam = homNay.getFullYear();

    document.getElementById("ngay").value = ngay;
    document.getElementById("thang").value = thang;
    document.getElementById("nam").value = nam;

    inLich(ngay, thang, nam);
    inLoiChao();
})();
