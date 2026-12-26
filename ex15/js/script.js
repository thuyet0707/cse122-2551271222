const oPhepTinh = document.getElementById("phep-tinh");
const oKetQua = document.getElementById("ket-qua");
const oBanPhim = document.getElementById("ban-phim");

let bieuThuc = "";
let vuaTinh = false;

// Đổi ký hiệu trên bàn phím sang toán tử JavaScript
function doiToanTu(chuoi) {
    return chuoi
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");
}

// Tách biểu thức thành các token: số, toán tử, dấu ngoặc, dấu %
function tachToken(chuoi) {
    const token = [];
    let i = 0;
    while (i < chuoi.length) {
        const ky = chuoi[i];
        if (ky === " ") {
            i++;
            continue;
        }
        if (/[0-9.]/.test(ky)) {
            let j = i;
            while (j < chuoi.length && /[0-9.]/.test(chuoi[j])) j++;
            const phanSo = chuoi.slice(i, j);
            if (!/^(\d+\.?\d*|\.\d+)$/.test(phanSo)) {
                throw new Error("So không hợp lệ");
            }
            token.push({ loai: "so", giaTri: parseFloat(phanSo) });
            i = j;
            continue;
        }
        if ("+-*/()%".includes(ky)) {
            token.push({ loai: ky === "%" ? "pt" : ky });
            i++;
            continue;
        }
        throw new Error("Ký tự không hợp lệ");
    }
    return token;
}

// Bộ phân tích biểu thức đệ quy (thay cho Function/eval, tránh thực thi mã lạ)
function tinhGiaTri(chuoi) {
    const token = tachToken(doiToanTu(chuoi));
    let viTri = 0;

    const nhin = () => token[viTri];
    const an = () => token[viTri++];

    function docBieuThuc() {
        let trai = docHang();
        if (trai.pt) {
            trai = { giaTri: trai.giaTri / 100, pt: false };
        }
        while (nhin() && (nhin().loai === "+" || nhin().loai === "-")) {
            const phep = an().loai;
            const phai = docHang();
            const giaTriPhai = phai.pt ? (trai.giaTri * phai.giaTri) / 100 : phai.giaTri;
            trai = { giaTri: phep === "+" ? trai.giaTri + giaTriPhai : trai.giaTri - giaTriPhai, pt: false };
        }
        return trai;
    }

    function docHang() {
        let trai = docNhan();
        while (nhin() && (nhin().loai === "*" || nhin().loai === "/")) {
            const phep = an().loai;
            const phai = docNhan();
            const a = trai.pt ? trai.giaTri / 100 : trai.giaTri;
            const b = phai.pt ? phai.giaTri / 100 : phai.giaTri;
            if (phep === "/" && b === 0) throw new Error("Chia cho 0");
            trai = { giaTri: phep === "*" ? a * b : a / b, pt: false };
        }
        return trai;
    }

    function docNhan() {
        let nut = docToanHang();
        let laPhanTram = false;
        while (nhin() && nhin().loai === "pt") {
            an();
            nut = { giaTri: nut.giaTri, pt: true };
            laPhanTram = true;
        }
        return nut;
    }

    function docToanHang() {
        const t = nhin();
        if (!t) throw new Error("Thiếu toán hạng");
        if (t.loai === "so") {
            an();
            return { giaTri: t.giaTri, pt: false };
        }
        if (t.loai === "(") {
            an();
            const trong = docBieuThuc();
            if (!nhin() || nhin().loai !== ")") throw new Error("Thiếu ngoặc đóng");
            an();
            return trong;
        }
        if (t.loai === "-") {
            an();
            const sau = docNhan();
            const giaTri = sau.pt ? sau.giaTri / 100 : sau.giaTri;
            return { giaTri: -giaTri, pt: false };
        }
        throw new Error("Biểu thức không hợp lệ");
    }

    const kq = docBieuThuc().giaTri;
    if (viTri < token.length) throw new Error("Biểu thức không hợp lệ");
    if (typeof kq !== "number" || !isFinite(kq)) throw new Error("Không tính được");
    return Math.round(kq * 1e10) / 1e10;
}

// Vẽ lại màn hình
function veManHinh(ketQua) {
    oPhepTinh.textContent = bieuThuc;
    oKetQua.textContent = ketQua !== undefined ? ketQua : (bieuThuc || "0");
}

// Kiểm tra trước khi thêm dấu chấm: không cho hai dấu chấm trong cùng một số
function themDauChamDuoc() {
    const manh = bieuThuc.split(/[+\-*/()%]/).pop();
    return !manh.includes(".");
}

// Xử lý từng phím bấm
function bamPhim(giaTri) {
    if (giaTri === "C") {
        bieuThuc = "";
        vuaTinh = false;
        veManHinh("0");
        return;
    }

    if (giaTri === "=") {
        if (bieuThuc === "") {
            return;
        }
        try {
            const ketQua = tinhGiaTri(bieuThuc);
            oPhepTinh.textContent = bieuThuc + " =";
            oKetQua.textContent = ketQua;
            bieuThuc = String(ketQua);
            vuaTinh = true;
        } catch (loi) {
            oPhepTinh.textContent = bieuThuc + " =";
            oKetQua.textContent = "Lỗi";
            bieuThuc = "";
            vuaTinh = false;
        }
        return;
    }

    // Sau khi vừa tính: bấm số thì bắt đầu biểu thức mới, bấm toán tử thì tính tiếp từ kết quả
    if (vuaTinh) {
        if (/[0-9.(]/.test(giaTri)) {
            bieuThuc = "";
        }
        vuaTinh = false;
    }

    if (giaTri === "." && !themDauChamDuoc()) {
        return;
    }

    const toanTu = "+−×÷%";
    const kyTuCuoi = bieuThuc.slice(-1);
    if (toanTu.includes(giaTri) && toanTu.includes(kyTuCuoi) && giaTri !== "−") {
        bieuThuc = bieuThuc.slice(0, -1);
    }

    bieuThuc += giaTri;
    veManHinh(bieuThuc);
}

// Bắt sự kiện bấm chuột trên bàn phím
oBanPhim.addEventListener("click", function (event) {
    const nut = event.target.closest(".nut");
    if (!nut) {
        return;
    }
    bamPhim(nut.dataset.giaTri);
});

// Hỗ trợ gõ phím trên bàn phím máy tính
document.addEventListener("keydown", function (event) {
    const phim = event.key;
    if (/^[0-9.()]$/.test(phim)) {
        bamPhim(phim);
    } else if (phim === "+" || phim === "-") {
        event.preventDefault();
        bamPhim(phim === "-" ? "−" : "+");
    } else if (phim === "*" || phim === "x") {
        bamPhim("×");
    } else if (phim === "/") {
        event.preventDefault();
        bamPhim("÷");
    } else if (phim === "%") {
        bamPhim("%");
    } else if (phim === "Enter" || phim === "=") {
        event.preventDefault();
        bamPhim("=");
    } else if (phim === "Backspace") {
        bieuThuc = bieuThuc.slice(0, -1);
        vuaTinh = false;
        veManHinh(bieuThuc || "0");
    } else if (phim === "Escape") {
        bamPhim("C");
    }
});

veManHinh("0");
