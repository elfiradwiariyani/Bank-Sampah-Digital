// STORAGE
const KEY = "bsd_jenis_sampah_v1";

const dummyData = [{
        id: genId(),
        name: "Plastik",
        poin: 3,
        img: "plastik.jpg",
        status: "active"
    },
    {
        id: genId(),
        name: "Kertas",
        poin: 2,
        img: "kertas.jpg",
        status: "active"
    },
    {
        id: genId(),
        name: "Kaca",
        poin: 5,
        img: "kaca.jpg",
        status: "active"
    },
    {
        id: genId(),
        name: "Elektronik",
        poin: 8,
        img: "elektronik.jpg",
        status: "active"
    }
];

function genId() {
    return "s_" + Math.random().toString(36).substring(2, 8);
}

function readStore() {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
        localStorage.setItem(KEY, JSON.stringify(dummyData));
        return dummyData.slice();
    }
    return JSON.parse(raw);
}

function writeStore(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
}

let items = readStore();
let editing = null;
let deleting = null;

// DOM SELECTOR
const sampahGrid = document.getElementById("sampahGrid");
const sampahTable = document.querySelector("#sampahTable tbody");

const modal = document.getElementById("modalSampah");
const confirmDelete = document.getElementById("confirmDelete");

const search = document.getElementById("searchJenis");
const filter = document.getElementById("filterStatus");

// FORM elements
const f_name = document.getElementById("s_name");
const f_poin = document.getElementById("s_poin");
const f_img = document.getElementById("s_img");
const f_preview = document.getElementById("s_preview");
const f_status = document.getElementById("s_status");

const btnAdd = document.getElementById("btnAdd");
const btnCancel = document.getElementById("btnCancel");
const modalTitle = document.getElementById("modalTitle");

const btnCancelDelete = document.getElementById("btnCancelDelete");
const btnConfirmDelete = document.getElementById("btnConfirmDelete");
const deleteLabel = document.getElementById("deleteLabel");


// INITIAL RENDER
renderAll();

// EVENTS
btnAdd.onclick = openAdd;
btnCancel.onclick = closeModal;
btnCancelDelete.onclick = () => confirmDelete.style.display = "none";
btnConfirmDelete.onclick = doDelete;
f_img.onchange = previewImage;
search.oninput = renderAll;
filter.onchange = renderAll;


// MAIN RENDER FUNCTION
function renderAll() {
    items = readStore();

    const q = search.value.toLowerCase();
    const fs = filter.value;

    const filtered = items.filter(x => {
        const okStatus = fs === "all" || x.status === fs;
        const okSearch = x.name.toLowerCase().includes(q);
        return okStatus && okSearch;
    });

    // GRID
    sampahGrid.innerHTML = "";
    filtered.forEach(x => sampahGrid.appendChild(renderCard(x)));

    // TABLE
    sampahTable.innerHTML = "";
    filtered.forEach((x, i) => sampahTable.appendChild(renderRow(x, i + 1)));
}


// CARD TEMPLATE
function renderCard(x) {
    const box = document.createElement("div");
    box.className = "sampah-card";

    box.innerHTML = `
    ${x.img ? `<img src="${x.img}">` 
            : `<div style="width:100%;height:120px;background:#eef6ee;border-radius:8px;display:flex;justify-content:center;align-items:center;color:#aaa">No Image</div>`}
    
    <div class="meta">
      <h4>${x.name}</h4>
      <div class="poin">${x.poin} Poin/kg</div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span style="font-size:13px;color:#666;">${x.status === "active" ? "Aktif" : "Nonaktif"}</span>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-muted" onclick="editItem('${x.id}')">Edit</button>
        <button class="btn btn-danger" onclick="askDelete('${x.id}')">Hapus</button>
      </div>
    </div>
  `;
    return box;
}


// TABLE ROW
function renderRow(x, no) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
    <td>${no}</td>
    <td>${x.img ? `<img src="${x.img}">` : "-"}</td>
    <td>${x.name}</td>
    <td>${x.poin}</td>
    <td>${x.status}</td>
    <td>
      <button class="btn btn-muted" onclick="editItem('${x.id}')">Edit</button>
      <button class="btn btn-danger" onclick="askDelete('${x.id}')">Hapus</button>
    </td>
  `;
    return tr;
}


// OPEN ADD MODAL
function openAdd() {
    editing = null;
    modalTitle.textContent = "Tambah Jenis Sampah";
    f_name.value = "";
    f_poin.value = "";
    f_status.value = "active";
    f_img.value = "";
    f_preview.style.display = "none";
    modal.style.display = "flex";
}

// EDIT ITEM
function editItem(id) {
    editing = id;
    const x = items.find(t => t.id === id);

    modalTitle.textContent = "Edit Jenis Sampah";

    f_name.value = x.name;
    f_poin.value = x.poin;
    f_status.value = x.status;

    if (x.img) {
        f_preview.src = x.img;
        f_preview.style.display = "block";
    } else {
        f_preview.style.display = "none";
    }

    modal.style.display = "flex";
}

window.editItem = editItem;


// SAVE (ADD / EDIT)
document.getElementById("sampahForm").onsubmit = function (e) {
    e.preventDefault();

    const name = f_name.value.trim();
    const poin = Number(f_poin.value);
    const status = f_status.value;
    const img = f_preview.src || "";

    if (!name) return alert("Nama tidak boleh kosong.");
    if (poin <= 0) return alert("Poin harus lebih dari 0.");

    if (editing) {
        // update
        items = items.map(t => t.id === editing ? {
                ...t,
                name,
                poin,
                status,
                img
            } :
            t
        );
    } else {
        // new
        items.push({
            id: genId(),
            name,
            poin,
            status,
            img
        });
    }

    writeStore(items);
    closeModal();
    renderAll();
    alert("Berhasil disimpan.");
};


// IMAGE PREVIEW
function previewImage(e) {
    const f = e.target.files[0];
    if (!f) return f_preview.style.display = "none";

    const reader = new FileReader();
    reader.onload = ev => {
        f_preview.src = ev.target.result;
        f_preview.style.display = "block";
    };
    reader.readAsDataURL(f);
}


// DELETE REQUEST
function askDelete(id) {
    deleting = id;
    const x = items.find(t => t.id === id);
    deleteLabel.textContent = `Hapus jenis sampah "${x.name}"?`;
    confirmDelete.style.display = "flex";
}

window.askDelete = askDelete;


// CONFIRM DELETE
function doDelete() {
    items = items.filter(t => t.id !== deleting);
    writeStore(items);
    confirmDelete.style.display = "none";
    renderAll();
    alert("Jenis sampah berhasil dihapus.");
}


// CLOSE MODAL
function closeModal() {
    modal.style.display = "none";
    f_img.value = "";
    f_preview.style.display = "none";
}