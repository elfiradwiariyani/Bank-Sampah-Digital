document.addEventListener("DOMContentLoaded", () => {

    const inputList = document.getElementById("inputList");
    const totalPoinDisplay = document.getElementById("totalPoin");
    const addBtn = document.getElementById("addBtn");

    // ==========================
    // DATA JENIS SAMPAH
    // ==========================
    const jenisData = {
        plastik: {
            poin: 3,
            img: "plastik.jpg"
        },
        kertas: {
            poin: 2,
            img: "kertas.jpg"
        },
        kaleng: {
            poin: 4,
            img: "kaleng.jpg"
        },
        potongan_kayu: {
            poin: 1,
            img: "kayu.jpg"
        },
        kaca: {
            poin: 5,
            img: "kaca.jpg"
        },
        elektronik: {
            poin: 8,
            img: "elektronik.jpg"
        },
        kain: {
            poin: 1,
            img: "kain.jpg"
        },
        Dedauanan: {
            poin: 1,
            img: "dedaunan.jpg"
        },

        Logam: {
            poin: 6,
            img: "logam.jpg"
        },
        Kardus: {
            poin: 2,
            img: "kardus.jpg"
        }
    };

    // ==========================
    // BUAT ROW INPUT
    // ==========================
    function buatRow() {
        const row = document.createElement("div");
        row.classList.add("item-row");

        row.innerHTML = `
            <img class="preview-img" src="https://i.imgur.com/Ux6WdS9.png" alt="Sample">

            <select class="jenis">
                <option value="">Pilih Jenis Sampah</option>
                ${Object.keys(jenisData)
                    .map(key => `<option value="${key}">${key.charAt(0).toUpperCase() + key.slice(1)} (${jenisData[key].poin} poin/kg)</option>`)
                    .join("")}
            </select>

            <input type="number" class="berat" placeholder="Berat (kg)" min="0" step="0.1">

            <button type="button" class="remove-btn">X</button>
        `;

        inputList.appendChild(row);

        // EVENT HAPUS ROW
        row.querySelector(".remove-btn").onclick = () => {
            row.remove();
            hitungTotal();
        };

        // EVENT GANTI JENIS (GANTI GAMBAR)
        row.querySelector(".jenis").onchange = () => {
            const val = row.querySelector(".jenis").value;
            row.querySelector(".preview-img").src =
                (jenisData[val] && jenisData[val].img) || "https://i.imgur.com/Ux6WdS9.png";
            hitungTotal();
        };

        // EVENT INPUT BERAT
        row.querySelector(".berat").oninput = hitungTotal;
    }

    // ==========================
    // HITUNG TOTAL POIN
    // ==========================
    function hitungTotal() {
        let total = 0;

        document.querySelectorAll(".item-row").forEach(row => {
            const jenis = row.querySelector(".jenis").value;
            const berat = parseFloat(row.querySelector(".berat").value) || 0;

            if (jenis && berat > 0) {
                total += jenisData[jenis].poin * berat;
            }
        });

        totalPoinDisplay.textContent = total;
    }

    // ==========================
    // TOMBOL TAMBAH ROW
    // ==========================
    addBtn.addEventListener("click", buatRow);

    // BIKIN SATU ROW AWAL
    buatRow();
});

// ==========================
// SUBMIT FORM (PESAN BERHASIL + VALIDASI FOTO)
// ==========================
document.getElementById("setoranForm").addEventListener("submit", function (e) {
    e.preventDefault(); // cegah reload halaman

    const rows = document.querySelectorAll(".item-row");
    let valid = false;

    // Validasi jenis & berat
    rows.forEach(row => {
        const jenis = row.querySelector(".jenis").value;
        const berat = parseFloat(row.querySelector(".berat").value);
        if (jenis !== "" && berat > 0) valid = true;
    });

    if (!valid) {
        alert("❗ Harap isi minimal 1 jenis sampah dengan berat yang benar.");
        return;
    }

    // Validasi foto wajib
    const foto = document.getElementById("foto");
    if (foto.files.length === 0) {
        alert("📸 Harap upload foto bukti setoran terlebih dahulu.");
        return;
    }

    // Notifikasi sukses
    const notif = document.createElement("div");
    notif.className = "notif-success";
    notif.innerText = "Setoran berhasil dikirim ✔️";

    document.body.appendChild(notif);

    setTimeout(() => {
        notif.classList.add("show");
    }, 50);

    setTimeout(() => {
        notif.classList.remove("show");
        setTimeout(() => notif.remove(), 300);
    }, 2500);

    // Reset form & total
    document.getElementById("setoranForm").reset();
    inputList.innerHTML = "";
    buatRow();
    totalPoinDisplay.textContent = "0";
});

const toggleTheme = document.getElementById("toggleTheme");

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