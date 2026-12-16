// Bài 22: chuyển đổi giao diện Sáng / Tối bằng biến CSS + JavaScript
const congGat = document.getElementById("congGat");
const trangThai = document.getElementById("trangThai");
const body = document.body;

// Ghi nhớ lựa chọn của người dùng
const daLuu = localStorage.getItem("cheDoToi");

function apDungCheDo(toi) {
    if (toi) {
        body.classList.add("toi");
        trangThai.textContent = "Đang ở chế độ Tối";
        congGat.setAttribute("aria-pressed", "true");
    } else {
        body.classList.remove("toi");
        trangThai.textContent = "Đang ở chế độ Sáng";
        congGat.setAttribute("aria-pressed", "false");
    }
}

// Khôi phục trạng thái đã lưu khi tải trang
apDungCheDo(daLuu === "1");

// Bật / tắt chế độ tối khi bấm nút gạt
congGat.addEventListener("click", function () {
    const batDau = body.classList.contains("toi");
    apDungCheDo(!batDau);
    localStorage.setItem("cheDoToi", batDau ? "0" : "1");
});
