const oPhepTinh = document.getElementById("phep-tinh");
const oKetQua = document.getElementById("ket-qua");
const oBanPhim = document.getElementById("ban-phim");

let bieuThuc = "";

// Đổi ký hiệu trên bàn phím sang toán tử JavaScript
function doiToanTu(chuoi) {
    return chuoi
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")
        .replace(/%/g, "/100");
}

// Tính giá trị biểu thức một cách an toàn: chỉ cho phép số và toán tử
function tinhGiaTri(chuoi) {
    const daDoi = doiToanTu(chuoi);
    if (!/^[0-9+\-*/().\s]+$/.test(daDoi)) {
        return "Lỗi";
    }
    try {
        const ketQua = Function('"use strict"; return (' + daDoi + ")")();
        if (typeof ketQua !== "number" || !isFinite(ketQua)) {
            return "Lỗi";
        }
        // Làm tròn phần thập phân dài do sai số dấu phẩy động
        return Math.round(ketQua * 1e10) / 1e10;
    } catch (loi) {
        return "Lỗi";
    }
}

// Vẽ lại màn hình
function veManHinh(ketQua) {
    oPhepTinh.textContent = bieuThuc;
    oKetQua.textContent = ketQua !== undefined ? ketQua : (bieuThuc || "0");
}

// Xử lý từng phím bấm
function bamPhim(giaTri) {
    if (giaTri === "C") {
        bieuThuc = "";
        veManHinh("0");
        return;
    }

    if (giaTri === "=") {
        if (bieuThuc === "") {
            return;
        }
        const ketQua = tinhGiaTri(bieuThuc);
        oPhepTinh.textContent = bieuThuc + " =";
        oKetQua.textContent = ketQua;
        bieuThuc = (ketQua === "Lỗi") ? "" : String(ketQua);
        return;
    }

    // Không cho phép hai toán tử đứng liền nhau (trừ dấu trừ)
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
        veManHinh(bieuThuc || "0");
    } else if (phim === "Escape") {
        bamPhim("C");
    }
});

veManHinh("0");
