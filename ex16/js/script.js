const formNhap = document.getElementById("thanh-nhap");
const oNhap = document.getElementById("o-nhap");
const danhSach = document.getElementById("danh-sach");
const chanTrang = document.getElementById("chan-trang");

// Mảng trạng thái công việc
let danhSachViec = [
    { ten: "Ôn lại kiến thức JavaScript buổi 6", xong: false },
    { ten: "Làm bài tập To-do List", xong: true },
    { ten: "Chuẩn bị bài cho buổi học tiếp theo", xong: false }
];

// Cập nhật dòng thống kê "Còn X việc chưa hoàn thành"
function capNhatChanTrang() {
    const chuaXong = danhSachViec.filter(function (viec) {
        return !viec.xong;
    }).length;
    chanTrang.textContent = "Còn " + chuaXong + " việc chưa hoàn thành";
}

// Vẽ lại toàn bộ danh sách từ mảng trạng thái
function veDanhSach() {
    danhSach.innerHTML = "";

    danhSachViec.forEach(function (viec, chiSo) {
        const li = document.createElement("li");
        if (viec.xong) {
            li.classList.add("done");
        }

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";

        const tenViec = document.createElement("span");
        tenViec.className = "ten-viec";
        tenViec.textContent = viec.ten;

        const nutXoa = document.createElement("button");
        nutXoa.type = "button";
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";

        // Bấm vào dòng hoặc ô vuông: đổi trạng thái hoàn thành
        function doiTrangThai(event) {
            if (event.target === nutXoa) {
                return;
            }
            danhSachViec[chiSo].xong = !danhSachViec[chiSo].xong;
            veDanhSach();
            capNhatChanTrang();
        }

        li.addEventListener("click", doiTrangThai);
        oKiem.addEventListener("click", doiTrangThai);

        // Bấm nút Xoá: bỏ công việc khỏi danh sách
        nutXoa.addEventListener("click", function (event) {
            event.stopPropagation();
            danhSachViec.splice(chiSo, 1);
            veDanhSach();
            capNhatChanTrang();
        });

        li.appendChild(oKiem);
        li.appendChild(tenViec);
        li.appendChild(nutXoa);
        danhSach.appendChild(li);
    });
}

// Thêm công việc mới (dùng <form> nên Enter và nút bấm đều chạy)
formNhap.addEventListener("submit", function (event) {
    event.preventDefault();

    const tenMoi = oNhap.value.trim();
    if (tenMoi === "") {
        return;
    }

    danhSachViec.push({ ten: tenMoi, xong: false });
    oNhap.value = "";          // xoá trắng ô nhập
    oNhap.focus();

    veDanhSach();
    capNhatChanTrang();
});

veDanhSach();
capNhatChanTrang();
