let dataUser = [{
        nama: "Elvira",
        email: "elvira@gmail.com",
        hp: "08123456789",
        alamat: "Perum Asri 67",
        foto: "https://i.imgur.com/FKMkS0z.jpeg",
        totalSetoran: 5,
        totalBerat: 9,
        totalPoin: 26,
        tanggalDaftar: "2025-01-01"
    },
    {
        nama: "Putri Laras",
        email: "laras@gmail.com",
        hp: "08987654321",
        alamat: "Jalan Seniasri No.26",
        foto: "https://i.imgur.com/dRJjZfT.jpeg",
        totalSetoran: 2,
        totalBerat: 3,
        totalPoin: 10,
        tanggalDaftar: "2025-01-03"
    },
    {
        nama: "Sekar Ayu",
        email: "Sekar@gmail.com",
        hp: "08987654321",
        alamat: "Jalan Pandesari No.27",
        foto: "https://i.imgur.com/dRJjZfT.jpeg",
        totalSetoran: 1,
        totalBerat: 2,
        totalPoin: 7,
        tanggalDaftar: "2025-01-03"
    },
    {
        nama: "Dewi Lestari",
        email: "Dewi@gmail.com",
        hp: "08987654321",
        alamat: "Jalan Pahlawan No.25",
        foto: "https://i.imgur.com/dRJjZfT.jpeg",
        totalSetoran: 2,
        totalBerat: 4,
        totalPoin: 8,
        tanggalDaftar: "2025-01-03"
    }
];

const tbody = document.querySelector("#tableUser tbody");
let chart;
let indexEdit = null;

function renderTable() {
    tbody.innerHTML = "";

    dataUser.forEach((u, i) => {
        tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td><img src="${u.foto}"></td>
        <td>${u.nama}</td>
        <td>${u.email}</td>
        <td>${u.hp}</td>
        <td>${u.alamat}</td>
        <td>${u.totalSetoran}</td>
        <td>${u.totalBerat} kg</td>
        <td>${u.totalPoin}</td>
        <td>${u.tanggalDaftar}</td>
        <td>
          <div class="action-btn">
            <button class="btn-edit" onclick="editUser(${i})">Edit</button>
            <button class="btn-delete" onclick="hapusUser(${i})">Hapus</button>
          </div>
        </td>
      </tr>
    `;
    });

    renderLeaderboard();
    renderChart();
}

function renderLeaderboard() {
    const box = document.getElementById("topUserCard");
    box.innerHTML = "";

    let top3 = [...dataUser].sort((a, b) => b.totalPoin - a.totalPoin).slice(0, 3);
    const medal = ["🥇", "🥈", "🥉"];

    top3.forEach((u, i) => {
        box.innerHTML += `
      <div class="leader-card rank-${i+1}">
        <strong>${medal[i]} ${u.nama}</strong><br>
        Poin: ${u.totalPoin}<br>
        Setoran: ${u.totalSetoran}<br>
        Berat: ${u.totalBerat} kg
      </div>
    `;
    });
}

function renderChart() {
    if (chart) chart.destroy();

    chart = new Chart(chartSetoran, {
        type: "bar",
        data: {
            labels: dataUser.map(u => u.nama),
            datasets: [{
                data: dataUser.map(u => u.totalPoin),
                backgroundColor: "#1daa52"
            }]
        }
    });
}

function editUser(i) {
    indexEdit = i;
    let u = dataUser[i];

    editNama.value = u.nama;
    editEmail.value = u.email;
    editHp.value = u.hp;
    editAlamat.value = u.alamat;

    modalUser.style.display = "flex";
}

function simpanUser() {
    let u = dataUser[indexEdit];
    u.nama = editNama.value;
    u.email = editEmail.value;
    u.hp = editHp.value;
    u.alamat = editAlamat.value;

    modalUser.style.display = "none";
    renderTable();
}

function tutupModal() {
    modalUser.style.display = "none";
}

function hapusUser(i) {
    if (confirm("Hapus user ini?")) {
        dataUser.splice(i, 1);
        renderTable();
    }
}

renderTable();

// BUTTON CARI
document.getElementById("btnCari").onclick = () => {
    renderTable();
};

// BUTTON RESET
document.getElementById("btnReset").onclick = () => {
    document.getElementById("filterStart").value = "";
    document.getElementById("filterEnd").value = "";
    document.getElementById("filterNama").value = "";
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

// SIMPLE CHART
function updateChart(data) {
    let labels = data.map(x => x.nama);
    let poin = data.map(x => x.totalPoin);

    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("chartSetoran"), {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                data: poin
            }]
        }
    });
}
// ================= EXPORT CSV USER =================
document.getElementById("btnExportCSV").onclick = () => {

    let csv = "No,Nama,Email,No HP,Alamat,Total Setoran,Total Berat,Total Poin,Tanggal Daftar\n";

    dataUser.forEach((u, index) => {
        csv += `${index + 1},"${u.nama}","${u.email}","${u.hp}","${u.alamat}",${u.totalSetoran},${u.totalBerat},${u.totalPoin},"${u.tanggalDaftar}"\n`;
    });

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "laporan_user.csv";
    a.click();

    URL.revokeObjectURL(url);
};