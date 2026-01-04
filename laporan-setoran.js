/************************************************
 * DATA SETORAN
 * 1 SETORAN = 1 USER + BANYAK JENIS SAMPAH
 ************************************************/
let dataSetoran = [{
        user: "Elvira",
        foto: "sampah1.jpg",
        tanggalSetor: "2025-01-05",
        tanggalPickup: "2025-01-07",
        detail: [{
                jenis: "Plastik",
                berat: 4,
                poin: 12
            },
            {
                jenis: "Kertas",
                berat: 3,
                poin: 9
            }
        ]
    },
    {
        user: "Putri Laras",
        foto: "sampah2.jpg",
        tanggalSetor: "2025-01-06",
        tanggalPickup: "2025-01-08",
        detail: [{
                jenis: "Plastik",
                berat: 5,
                poin: 15
            },
            {
                jenis: "Logam",
                berat: 2,
                poin: 8
            }
        ]
    },
    {
        user: "Dewi lestari",
        foto: "sampah1.jpg",
        tanggalSetor: "2025-01-06",
        tanggalPickup: "2025-01-08",
        detail: [{
                jenis: "Kayu",
                berat: 6,
                poin: 10
            },
            {
                jenis: "Organik",
                berat: 2,
                poin: 8
            }
        ]
    }
];

/************************************************
 * VARIABEL GLOBAL
 ************************************************/
const tbody = document.getElementById("tbody");
const chart = document.getElementById("chartJenis");
let indexEdit = null;

/************************************************
 * HITUNG STATISTIK
 ************************************************/
function hitungStatistik() {
    let totalBerat = 0;
    let totalPoin = 0;

    dataSetoran.forEach(setoran => {
        setoran.detail.forEach(d => {
            totalBerat += d.berat;
            totalPoin += d.poin;
        });
    });

    document.getElementById("totalSetoran").innerText = dataSetoran.length;
    document.getElementById("totalBerat").innerText = totalBerat + " kg";
    document.getElementById("totalPoin").innerText = totalPoin;
}

/************************************************
 * RENDER TABEL SETORAN
 ************************************************/
function renderTable(data = dataSetoran) {
    tbody.innerHTML = "";

    data.forEach((s, index) => {
        const jenisText = s.detail
            .map(d => `${d.jenis} (${d.berat} kg)`)
            .join(", ");

        const totalBerat = s.detail.reduce((a, b) => a + b.berat, 0);
        const totalPoin = s.detail.reduce((a, b) => a + b.poin, 0);

        tbody.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${s.user}</td>

            <!-- FOTO (kolom ke-3) -->
            <td>
                <img src="${s.foto}" class="bukti" alt="Bukti Setoran">
            </td>

            <td>${s.tanggalSetor}</td>
            <td>${s.tanggalPickup}</td>
            <td>${jenisText}</td>
            <td>${totalBerat} kg</td>
            <td>${totalPoin}</td>

            <td>
                <button class="btn btn-edit" onclick="editSetoran(${index})">Edit</button>
                <button class="btn btn-delete" onclick="hapusSetoran(${index})">Hapus</button>
            </td>
        </tr>
        `;
    });
    renderChart();
    hitungStatistik();
}

/************************************************
 * GRAFIK JENIS SAMPAH TERBANYAK
 ************************************************/
function renderChart() {
    chart.innerHTML = "";

    let rekap = {};

    dataSetoran.forEach(s => {
        s.detail.forEach(d => {
            rekap[d.jenis] = (rekap[d.jenis] || 0) + d.berat;
        });
    });

    const jenisArr = Object.keys(rekap);
    if (jenisArr.length === 0) return;

    const max = Math.max(...Object.values(rekap));

    jenisArr.forEach(jenis => {
        const tinggi = (rekap[jenis] / max) * 200;

        chart.innerHTML += `
      <div class="bar-box">
        <div class="bar" style="height:${tinggi}px"></div>
        <div class="bar-label">${jenis}<br>${rekap[jenis]} kg</div>
      </div>
    `;
    });
}

/************************************************
 * EDIT SETORAN (BUKA MODAL)
 ************************************************/
function editSetoran(index) {
    indexEdit = index;
    const s = dataSetoran[index];

    document.getElementById("editUser").value = s.user;
    document.getElementById("editTglSetor").value = s.tanggalSetor;
    document.getElementById("editTglPickup").value = s.tanggalPickup;

    const container = document.getElementById("detailContainer");
    container.innerHTML = "";

    s.detail.forEach(d => {
        container.insertAdjacentHTML(
            "beforeend",
            buatDetailRow(d.jenis, d.berat)
        );
    });

    document.getElementById("modalEdit").style.display = "flex";
}

/************************************************
 * TEMPLATE BARIS DETAIL SAMPAH
 ************************************************/
function buatDetailRow(jenis = "", berat = "") {
    return `
    <div class="detail-row">
      <input type="text" placeholder="Jenis Sampah" value="${jenis}">
      <input type="number" placeholder="Berat (kg)" value="${berat}">
      <button class="btn btn-delete" onclick="this.parentElement.remove()">X</button>
    </div>
  `;
}

function tambahDetail() {
    document
        .getElementById("detailContainer")
        .insertAdjacentHTML("beforeend", buatDetailRow());
}

/************************************************
 * SIMPAN HASIL EDIT (FULL)
 ************************************************/
function simpanEdit() {
    const user = document.getElementById("editUser").value;
    const tanggalSetor = document.getElementById("editTglSetor").value;
    const tanggalPickup = document.getElementById("editTglPickup").value;

    const detailBaru = [];
    document.querySelectorAll("#detailContainer .detail-row").forEach(row => {
        const jenis = row.children[0].value.trim();
        const berat = parseFloat(row.children[1].value);

        if (jenis && !isNaN(berat)) {
            detailBaru.push({
                jenis,
                berat,
                poin: berat * 3 // aturan konversi poin
            });
        }
    });

    if (!user || !tanggalSetor || !tanggalPickup || detailBaru.length === 0) {
        alert("Semua data setoran wajib diisi!");
        return;
    }

    dataSetoran[indexEdit] = {
        user,
        tanggalSetor,
        tanggalPickup,
        detail: detailBaru
    };

    tutupModal();
    renderTable();
}

/************************************************
 * HAPUS SETORAN
 ************************************************/
function hapusSetoran(index) {
    if (confirm("Yakin ingin menghapus setoran ini?")) {
        dataSetoran.splice(index, 1);
        renderTable();
    }
}

/************************************************
 * TUTUP MODAL
 ************************************************/
function tutupModal() {
    document.getElementById("modalEdit").style.display = "none";
    indexEdit = null;
}

// ================= INIT =================
hitungStatistik();
renderTable();
renderChart();


// FILTER
document.getElementById("btnCari").onclick = () => {
    const nama = document.getElementById("filterUser").value.toLowerCase();
    const start = document.getElementById("filterStart").value;
    const end = document.getElementById("filterEnd").value;

    const hasil = dataSetoran.filter(s => {
        if (nama && !s.user.toLowerCase().includes(nama)) return false;
        if (start && s.tanggalSetor < start) return false;
        if (end && s.tanggalSetor > end) return false;
        return true;
    });

    renderTable(hasil);
};


// RESET
document.getElementById("btnReset").onclick = () => {
    document.getElementById("filterUser").value = "";
    document.getElementById("filterStart").value = "";
    document.getElementById("filterEnd").value = "";
    renderTable();
};

// EXPORT CSV
document.getElementById("btnExportCSV").onclick = () => {
    let csv = "No,Nama,Email,HP,Total Setoran,Total Berat,Total Poin,Tanggal Daftar\n";

    dataUser.forEach(u => {
        csv += `${u.no},${u.nama},${u.email},${u.hp},${u.totalSetoran},${u.totalBerat},${u.totalPoin},${u.tanggalDaftar}\n`;
    });

    const blob = new Blob([csv], {
        type: "text/csv"
    });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "laporan_user.csv";
    a.click();
};
// ================= EXPORT CSV SETORAN =================
document.getElementById("btnExportCSV").onclick = () => {

    let csv = "No,User,Tanggal Setor,Tanggal Pickup,Jenis Sampah,Total Berat (kg),Total Poin\n";

    dataSetoran.forEach((s, index) => {

        const jenis = s.detail
            .map(d => `${d.jenis} (${d.berat}kg)`)
            .join(" | ");

        const totalBerat = s.detail.reduce((a, b) => a + b.berat, 0);
        const totalPoin = s.detail.reduce((a, b) => a + b.poin, 0);

        csv += `${index + 1},"${s.user}","${s.tanggalSetor}","${s.tanggalPickup}","${jenis}",${totalBerat},${totalPoin}\n`;
    });

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "laporan_setoran.csv";
    a.click();

    URL.revokeObjectURL(url);
};