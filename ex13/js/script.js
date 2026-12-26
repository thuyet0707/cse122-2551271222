// Hai ảnh số của mỗi đơn vị thời gian
const oGioChuc = document.getElementById("h1");
const oGioDonVi = document.getElementById("h2");
const oPhutChuc = document.getElementById("m1");
const oPhutDonVi = document.getElementById("m2");
const oGiayChuc = document.getElementById("s1");
const oGiayDonVi = document.getElementById("s2");
const oLoiChao = document.getElementById("loi-chao");

// Đổi một số 0..59 thành đường dẫn ảnh 00.gif ... 09.gif
function anhSo(n) {
    return "images/" + String(n).padStart(2, "0") + ".gif";
}

// Tách hàng chục và hàng đơn vị rồi gán ảnh tương ứng
function ganHaiSo(soPhanTuChuc, soPhanDonVi, giaTri) {
    const chuc = Math.floor(giaTri / 10);
    const donVi = giaTri % 10;
    soPhanTuChuc.src = anhSo(chuc);
    soPhanDonVi.src = anhSo(donVi);
}

// Cập nhật đồng hồ theo giờ thực tế
function capNhat() {
    const bayGio = new Date();

    ganHaiSo(oGioChuc, oGioDonVi, bayGio.getHours());
    ganHaiSo(oPhutChuc, oPhutDonVi, bayGio.getMinutes());
    ganHaiSo(oGiayChuc, oGiayDonVi, bayGio.getSeconds());

    capNhatLoiChao(bayGio.getHours());
}

// Lời chào thay đổi theo buổi trong ngày
function capNhatLoiChao(gio) {
    let loiChao = "Chào buổi tối!";
    if (gio < 12) {
        loiChao = "Chào buổi sáng!";
    } else if (gio <= 17) {
        loiChao = "Chào buổi chiều!";
    }
    if (oLoiChao.textContent !== loiChao) {
        oLoiChao.textContent = loiChao;
    }
}

// Chạy ngay lần đầu rồi lặp lại mỗi giây
capNhat();
setInterval(capNhat, 1000);
