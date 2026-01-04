document.addEventListener("DOMContentLoaded", () => {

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
            poin: 3,
            img: "kain.jpg"
        },
        dedaunan: {
            poin: 2,
            img: "dedaunan.jpg"
        },
        logam: {
            poin: 4,
            img: "logam.jpg"
        },
        kardus: {
            poin: 4,
            img: "kardus.jpg"
        }

    };

    const cardContainer = document.getElementById("sampleCards");
    const inputList = document.getElementById("inputList");
    const addBtn = document.getElementById("addBtn");
    const totalPoinDisplay = document.getElementById("totalPoin");

    // Tampilkan kartu sampah
    Object.keys(jenisData).forEach(key => {
        const item = jenisData[key];

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${item.img}">
            <h3>${key.charAt(0).toUpperCase() + key.slice(1)}</h3>
            <p>${item.poin} poin/kg</p>
        `;

        cardContainer.appendChild(card);
    });

    // Buat row input
    function buatRow() {
        const row = document.createElement("div");
        row.classList.add("input-row");

        row.innerHTML = `
            <img class="preview-img" src="https://i.imgur.com/Ux6WdS9.png">

            <select class="jenis-select">
                <option value="">Pilih Jenis</option>
                ${Object.keys(jenisData).map(j =>
                    `<option value="${j}">${j.charAt(0).toUpperCase() + j.slice(1)} (${jenisData[j].poin} poin/kg)</option>`
                ).join("")}
            </select>

            <input type="number" class="berat-input" placeholder="Berat (kg)" min="0" step="0.1">

            <button class="remove-btn">X</button>
        `;

        inputList.appendChild(row);

        // Ganti gambar saat pilih jenis
        row.querySelector(".jenis-select").onchange = function () {
            const jenis = this.value;
            row.querySelector(".preview-img").src =
                (jenisData[jenis] && jenisData[jenis].img) || "https://i.imgur.com/Ux6WdS9.png";

            hitungTotal();
        };

        // Input berat
        row.querySelector(".berat-input").oninput = hitungTotal;

        // Hapus row
        row.querySelector(".remove-btn").onclick = () => {
            row.remove();
            hitungTotal();
        };
    }

    // Hitung total poin
    function hitungTotal() {
        let total = 0;

        document.querySelectorAll(".input-row").forEach(row => {
            const jenis = row.querySelector(".jenis-select").value;
            const berat = parseFloat(row.querySelector(".berat-input").value) || 0;

            if (jenis && jenisData[jenis]) {
                total += jenisData[jenis].poin * berat;
            }
        });

        totalPoinDisplay.textContent = total;
    }

    addBtn.onclick = buatRow;

    // row pertama otomatis muncul
    buatRow();

});

const toggleTheme = document.getElementById("toggleTheme");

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