// ============================================================
// DATA POIN PER KG – SESUAI DENGAN FORM USER
// ============================================================
const jenisData = {
    plastik: 3,
    kertas: 2,
    kaleng: 4,
    kayu: 1,
    kaca: 5,
    elektronik: 8,
    organik: 1,
    lainnya: 1,
    besi: 6,
    minyak: 2,
    sampah_b3: 10
};


// ============================================================
// DATA SETORAN (DUMMY) – SUPPORT MULTI ITEM
// ============================================================
let dataSetoran = [{
        id: 1,
        nama: "Aulia Putri",
        alamat: "Jl. Cemara No.21",
        tanggalInput: "2025-11-25",
        foto: "sampah1.jpg",
        items: [{
                jenis: "plastik",
                berat: 3.5,
                poin: 3 * 3.5
            },
            {
                jenis: "kertas",
                berat: 1.2,
                poin: 2 * 1.2
            }
        ]
    },
    {
        id: 2,
        nama: "Dewi Lestari",
        alamat: "Gg. Sukamaju No.12",
        tanggalInput: "2025-11-26",
        foto: "sampah2.jpg",
        items: [{
            jenis: "kaca",
            berat: 2.1,
            poin: 5 * 2.1
        }]
    }
];

let selectedSetoran = null;


// ============================================================
// LOAD LIST SETORAN
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
    loadSetoran();
});

function loadSetoran() {
    const list = document.getElementById("listSetoran");
    list.innerHTML = "";

    dataSetoran.forEach(item => {
        const totalPoin = item.items.reduce((acc, x) => acc + x.poin, 0);
        const totalBerat = item.items.reduce((acc, x) => acc + x.berat, 0);

        const box = document.createElement("div");
        box.classList.add("verif-card");

        box.innerHTML = `
            <img src="${item.foto}">
            <div class="verif-info">
                <p><b>${item.nama}</b></p>
                <p>Total ${totalBerat.toFixed(1)} kg • ${totalPoin.toFixed(1)} poin</p>
                <p>${item.items.length} jenis sampah</p>
            </div>
            <button class="verif-btn" onclick="bukaDetail(${item.id})">Periksa</button>
        `;

        list.appendChild(box);
    });
}


// ============================================================
// BUKA POPUP DETAIL
// ============================================================
function bukaDetail(id) {
    selectedSetoran = dataSetoran.find(x => x.id === id);

    document.getElementById("detailFoto").src = selectedSetoran.foto;
    document.getElementById("detailNama").textContent = selectedSetoran.nama;
    document.getElementById("detailAlamat").textContent = selectedSetoran.alamat;
    document.getElementById("detailTanggalInput").textContent = selectedSetoran.tanggalInput;

    const container = document.getElementById("editItemsContainer");
    container.innerHTML = "";

    // Tampilkan item sampah
    selectedSetoran.items.forEach((item, index) => {
        const div = document.createElement("div");
        div.classList.add("edit-item-box");

        div.innerHTML = `
            <label>Jenis Sampah:</label>
            <select class="editJenis" data-index="${index}">
                ${Object.keys(jenisData)
                    .map(j => `<option value="${j}" ${j === item.jenis ? "selected" : ""}>${j}</option>`)
                    .join("")}
            </select>

            <label>Berat (kg):</label>
            <input type="number" class="editBerat" data-index="${index}" value="${item.berat}" step="0.1">

            <label>Poin:</label>
            <input type="number" class="editPoin" data-index="${index}" value="${item.poin}" readonly>
        `;

        container.appendChild(div);
    });

    // Event auto hitung poin
    document.querySelectorAll(".editJenis").forEach(sel => sel.onchange = updatePoinItem);
    document.querySelectorAll(".editBerat").forEach(inp => inp.oninput = updatePoinItem);

    // Pickup H+2
    const tanggal = new Date(selectedSetoran.tanggalInput);
    tanggal.setDate(tanggal.getDate() + 2);

    document.getElementById("detailTanggal").value = tanggal.toISOString().slice(0, 10);

    document.getElementById("popupDetail").style.display = "flex";
}


// ============================================================
// AUTO HITUNG POIN
// ============================================================
function updatePoinItem() {
    document.querySelectorAll(".edit-item-box").forEach(box => {
        const jenis = box.querySelector(".editJenis").value;
        const berat = parseFloat(box.querySelector(".editBerat").value) || 0;
        const poinInput = box.querySelector(".editPoin");

        if (jenis && berat > 0) {
            poinInput.value = (jenisData[jenis] * berat).toFixed(1);
        } else {
            poinInput.value = 0;
        }
    });
}


// ============================================================
// TUTUP POPUP
// ============================================================
function tutupPopup() {
    document.getElementById("popupDetail").style.display = "none";
}


// ============================================================
// TERIMA SETORAN
// ============================================================
function terimaSetoran() {

    const jenisInputs = document.querySelectorAll(".editJenis");
    const beratInputs = document.querySelectorAll(".editBerat");
    const poinInputs = document.querySelectorAll(".editPoin");

    jenisInputs.forEach(input => {
        const i = input.dataset.index;
        selectedSetoran.items[i].jenis = input.value;
    });

    beratInputs.forEach(input => {
        const i = input.dataset.index;
        selectedSetoran.items[i].berat = parseFloat(input.value);
    });

    poinInputs.forEach(input => {
        const i = input.dataset.index;
        selectedSetoran.items[i].poin = parseFloat(input.value);
    });

    selectedSetoran.pickup = document.getElementById("detailTanggal").value;

    dataSetoran = dataSetoran.filter(x => x.id !== selectedSetoran.id);

    alert("✔ Setoran berhasil diverifikasi & data diperbarui.");

    tutupPopup();
    loadSetoran();
}


// ============================================================
// TOLAK SETORAN
// ============================================================
function tolakSetoran() {
    dataSetoran = dataSetoran.filter(x => x.id !== selectedSetoran.id);

    alert("❌ Setoran ditolak.");

    tutupPopup();
    loadSetoran();
}