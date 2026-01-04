/************************************************
 * DATA TRANSAKSI REWARD (DUMMY)
 ************************************************/
let dataReward = [{
        user: "Elvira",
        reward: "Tas Eco Cantik",
        poin: 5000,
        alamat: "Jl. Mawar No. 12, Surabaya",
        noHp: "-",
        noRek: "-",
        tanggal: "2025-01-03",
        status: "Diproses"
    },
    {
        user: "Bagus Firmansyah",
        reward: "Pulsa 10.000",
        poin: 2500,
        alamat: "-",
        noHp: "081234567890",
        noRek: "-",
        tanggal: "2025-01-05",
        status: "Selesai"
    },
    {
        user: "Sekar",
        reward: "Tarik Dana",
        poin: 10000,
        alamat: "-",
        noHp: "-",
        noRek: "1234567890 (BCA)",
        tanggal: "2025-01-06",
        status: "Diproses"
    }
];

/************************************************
 * DOM
 ************************************************/
const tbody = document.querySelector("#tableReward tbody");

/************************************************
 * RENDER UTAMA
 ************************************************/
function renderReward() {
    tbody.innerHTML = "";

    dataReward.forEach((r, i) => {
        tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${r.user}</td>
        <td>${r.reward}</td>
        <td>${r.poin}</td>
        <td>${r.alamat}</td>
        <td>${r.noHp}</td>
        <td>${r.noRek}</td>
        <td>${r.tanggal}</td>
        <td>${r.status}</td>
        <td>
          <div class="action-btn">
            <button class="btn-edit" onclick="openEditReward(${i})">Edit</button>
            <button class="btn-delete" onclick="hapusReward(${i})">Hapus</button>
          </div>
        </td>
      </tr>
    `;
    });

    // ===== STATISTIK =====
    totalKlaim.innerText = dataReward.length;
    totalSelesai.innerText = dataReward.filter(r => r.status === "Selesai").length;
    totalProses.innerText = dataReward.filter(r => r.status === "Diproses").length;
    totalTolak.innerText = dataReward.filter(r => r.status === "Ditolak").length;

    renderChart();
}

/************************************************
 * EDIT REWARD (MODAL)
 ************************************************/
let indexEdit = null;

function openEditReward(index) {
    indexEdit = index;
    const r = dataReward[index];

    editUser.value = r.user;
    editReward.value = r.reward;
    editPoin.value = r.poin;
    editAlamat.value = r.alamat;
    editNoHp.value = r.noHp;
    editNoRek.value = r.noRek;
    editStatus.value = r.status;

    modalReward.style.display = "flex";
    document.body.classList.add("modal-open"); // 🔥 kunci scroll
}


function simpanReward() {
    const r = dataReward[indexEdit];

    r.user = editUser.value;
    r.reward = editReward.value;
    r.poin = parseInt(editPoin.value);
    r.alamat = editAlamat.value || "-";
    r.noHp = editNoHp.value || "-";
    r.noRek = editNoRek.value || "-";
    r.status = editStatus.value;

    tutupModal();
    renderReward();
}

function tutupModal() {
    modalReward.style.display = "none";
    document.body.classList.remove("modal-open"); // 🔥 buka scroll
    indexEdit = null;
}

/************************************************
 * HAPUS
 ************************************************/
function hapusReward(index) {
    if (confirm("Yakin ingin menghapus transaksi reward ini?")) {
        dataReward.splice(index, 1);
        renderReward();
    }
}

/************************************************
 * GRAFIK PIE (BULAT)
 ************************************************/
function renderChart() {
    const box = document.getElementById("rewardChart");
    box.innerHTML = "";

    let rekap = {};
    dataReward.forEach(r => {
        rekap[r.reward] = (rekap[r.reward] || 0) + 1;
    });

    const canvas = document.createElement("canvas");
    canvas.width = 280;
    canvas.height = 280;
    box.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    const colors = ["#1da953", "#0d8b3c", "#9ED5C5", "#59C1BD", "#1a7851"];

    let start = 0;
    let total = Object.values(rekap).reduce((a, b) => a + b, 0);
    let i = 0;

    for (let key in rekap) {
        let slice = (rekap[key] / total) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(140, 140);
        ctx.arc(140, 140, 140, start, start + slice);
        ctx.fillStyle = colors[i++ % colors.length];
        ctx.fill();
        start += slice;
    }

    // legend
    const legend = document.createElement("div");
    legend.className = "chart-legend";
    for (let key in rekap) {
        legend.innerHTML += `<div>${key} (${rekap[key]})</div>`;
    }
    box.appendChild(legend);
}

/************************************************
 * INIT
 ************************************************/
renderReward();

/************************************************
 * EXPORT CSV
 ************************************************/
document.getElementById("btnExportCSV").onclick = function () {
    let csv = "User,Reward,Poin,Alamat,No HP,No Rekening,Tanggal,Status\n";

    dataReward.forEach(r => {
        csv += `"${r.user}","${r.reward}","${r.poin}","${r.alamat}","${r.noHp}","${r.noRek}","${r.tanggal}","${r.status}"\n`;
    });

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "laporan_reward.csv";
    a.click();

    URL.revokeObjectURL(url);
};