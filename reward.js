// ================== SALDO ==================
let saldo = 40000;

// ================== SUCCESS NOTIFICATION ==================
function showSuccess(msg) {
    const box = document.getElementById("successBox");
    const text = document.getElementById("successMessage");

    text.textContent = msg;
    box.style.display = "block";

    setTimeout(() => {
        box.style.display = "none";
    }, 3000);
}

// ================== POPUP CONTROL ==================
function closePopup() {
    document.querySelectorAll(".popup").forEach(p => p.style.display = "none");
}

// ================== CASH / RUPIAH ==================

// buka popup
function openCashForm() {
    document.getElementById("cashPopup").style.display = "flex";
    resetKonversi();
}

// hitung konversi realtime
function hitungKonversi() {
    let poin = parseInt(document.getElementById("cashPoin").value) || 0;

    let rupiah = (poin / 100) * 1000;
    let pajak = rupiah * 0.05;
    let diterima = rupiah - pajak;

    document.getElementById("rupiahView").textContent =
        "Rp" + rupiah.toLocaleString();

    document.getElementById("pajakView").textContent =
        "Rp" + pajak.toLocaleString();

    document.getElementById("terimaView").textContent =
        "Rp" + diterima.toLocaleString();
}

// reset tampilan konversi
function resetKonversi() {
    document.getElementById("rupiahView").textContent = "Rp0";
    document.getElementById("pajakView").textContent = "Rp0";
    document.getElementById("terimaView").textContent = "Rp0";
}

// konfirmasi tarik dana
function confirmCash() {
    let poin = parseInt(document.getElementById("cashPoin").value);
    let bank = document.getElementById("cashBank").value;
    let rek = document.getElementById("cashRek").value;
    let nama = document.getElementById("cashNama").value;

    if (!poin || !bank || !rek || !nama)
        return showSuccess("Semua data wajib diisi!");

    if (poin < 5000)
        return showSuccess("Minimal penarikan 5.000 poin");

    if (poin > saldo)
        return showSuccess("Poin kamu tidak mencukupi!");

    let rupiah = (poin / 100) * 1000;
    let pajak = rupiah * 0.05;
    let diterima = rupiah - pajak;

    saldo -= poin;
    document.getElementById("saldoPoin").textContent = saldo + " Poin";

    closePopup();

    showSuccess(
        `Penarikan berhasil!
Rp${diterima.toLocaleString()} akan ditransfer ke ${bank}
(Pajak Rp${pajak.toLocaleString()})`
    );
}

// ================== PULSA ==================
let pulsa = {};

function openPulsaForm(nama, poin) {
    pulsa = {
        nama,
        poin
    };
    document.getElementById("pulsaName").textContent = nama;
    document.getElementById("pulsaPoin").textContent = poin + " poin";
    document.getElementById("pulsaPopup").style.display = "flex";
}

function confirmPulsa() {
    let nomor = document.getElementById("pulsaNomor").value;

    if (!nomor)
        return showSuccess("Nomor HP tidak boleh kosong!");

    if (saldo < pulsa.poin)
        return showSuccess("Poin tidak cukup!");

    saldo -= pulsa.poin;
    document.getElementById("saldoPoin").textContent = saldo + " Poin";

    closePopup();
    showSuccess("Pulsa berhasil diproses untuk nomor " + nomor);
}

// ================== VOUCHER ==================
let voucher = {};

function openVoucherForm(nama, poin) {
    voucher = {
        nama,
        poin
    };
    document.getElementById("voucherName").textContent = nama;
    document.getElementById("voucherPoin").textContent = poin + " poin";
    document.getElementById("voucherPopup").style.display = "flex";
}

function confirmVoucher() {
    let nomor = document.getElementById("voucherNomor").value;

    if (!nomor)
        return showSuccess("Nomor tidak boleh kosong!");

    if (saldo < voucher.poin)
        return showSuccess("Poin tidak cukup!");

    saldo -= voucher.poin;
    document.getElementById("saldoPoin").textContent = saldo + " Poin";

    const kode = "VC-" + Math.random().toString(36).substring(2, 10).toUpperCase();

    closePopup();
    showSuccess("Voucher berhasil! Kode: " + kode);
}

// ================== BARANG ==================
let barang = {};

function openBarangForm(nama, poin) {
    barang = {
        nama,
        poin
    };
    document.getElementById("barangName").textContent = nama;
    document.getElementById("barangPoin").textContent = poin + " poin";
    document.getElementById("barangPopup").style.display = "flex";
}

function confirmBarang() {
    let nama = document.getElementById("barangNama").value;
    let hp = document.getElementById("barangHP").value;
    let alamat = document.getElementById("barangAlamat").value;

    if (!nama || !hp || !alamat)
        return showSuccess("Semua data harus diisi!");

    if (saldo < barang.poin)
        return showSuccess("Poin tidak cukup!");

    saldo -= barang.poin;
    document.getElementById("saldoPoin").textContent = saldo + " Poin";

    closePopup();
    showSuccess("Barang akan dikirim ke alamat kamu!");
}

// load theme saat halaman dibuka
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    if (toggleTheme) toggleTheme.innerText = "☀️";
}

if (toggleTheme) {
    toggleTheme.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
            toggleTheme.innerText = "☀️";
        } else {
            localStorage.setItem("theme", "light");
            toggleTheme.innerText = "🌙";
        }
    });
}