// admin-reward.js
// Manajemen reward sederhana dengan localStorage

const STORAGE_KEY = "bsd_rewards_v1";

// contoh data awal (akan tersimpan di localStorage)
const defaultRewards = [{
        id: genId(),
        name: "Pulsa 10.000",
        points: 2500,
        stock: 10,
        desc: "Pulsa isi ulang 10.000",
        img: "pulsa.jpg", // dataURL atau path
        status: "active"
    },
    {
        id: genId(),
        name: "Tas Eco Cantik",
        points: 5000,
        stock: 5,
        desc: "Tas belanja serut dari bahan daur ulang",
        img: "tas 1.jpg",
        status: "active"
    }
];

// UTIL
function genId() {
    return "r_" + Math.random().toString(36).slice(2, 9);
}

function readStore() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultRewards));
        return defaultRewards.slice();
    }
    try {
        return JSON.parse(raw);
    } catch (e) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultRewards));
        return defaultRewards.slice();
    }
}

function writeStore(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// STATE
let rewards = readStore();
let editingId = null;
let deleteId = null;

// DOM
const rewardGrid = document.getElementById("rewardGrid");
const rewardTableBody = document.querySelector("#rewardTable tbody");
const btnAdd = document.getElementById("btnAdd");

const modal = document.getElementById("modalReward");
const modalTitle = document.getElementById("modalTitle");
const rewardForm = document.getElementById("rewardForm");
const inputName = document.getElementById("r_name");
const inputPoints = document.getElementById("r_points");
const inputStock = document.getElementById("r_stock");
const inputDesc = document.getElementById("r_desc");
const inputImage = document.getElementById("r_image");
const inputStatus = document.getElementById("r_status");
const previewImg = document.getElementById("r_preview");
const btnCancel = document.getElementById("btnCancel");

const confirmModal = document.getElementById("confirmDelete");
const btnConfirmDelete = document.getElementById("btnConfirmDelete");
const btnCancelDelete = document.getElementById("btnCancelDelete");
const deleteLabel = document.getElementById("deleteLabel");

const searchInput = document.getElementById("searchReward");
const filterStatus = document.getElementById("filterStatus");

// INIT
renderAll();

// EVENTS
btnAdd.addEventListener("click", () => openModalForAdd());
btnCancel.addEventListener("click", closeModal);
rewardForm.addEventListener("submit", saveReward);
inputImage.addEventListener("change", handleImagePreview);
btnCancelDelete.addEventListener("click", closeDeleteModal);
btnConfirmDelete.addEventListener("click", confirmDelete);
searchInput.addEventListener("input", renderAll);
filterStatus.addEventListener("change", renderAll);

// RENDER
function renderAll() {
    rewards = readStore();
    const q = searchInput.value.trim().toLowerCase();
    const fs = filterStatus.value;

    // filter
    const filtered = rewards.filter(r => {
        if (fs !== "all" && r.status !== fs) return false;
        if (q === "") return true;
        return r.name.toLowerCase().includes(q) || (r.desc || "").toLowerCase().includes(q);
    });

    // grid
    rewardGrid.innerHTML = "";
    filtered.forEach(r => {
        rewardGrid.appendChild(renderCard(r));
    });

    // table
    rewardTableBody.innerHTML = "";
    filtered.forEach((r, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
      <td>${idx + 1}</td>
      <td>${r.img ? `<img src="${r.img}" alt="${escapeHtml(r.name)}">` : `<div style="width:64px;height:48px;background:#f2f6f2;border-radius:6px;display:flex;align-items:center;justify-content:center;color:#999">No</div>`}</td>
      <td>${escapeHtml(r.name)}</td>
      <td>${r.points}</td>
      <td>${r.stock}</td>
      <td>${r.status === "active" ? "Aktif" : "Nonaktif"}</td>
      <td>
        <button class="btn btn-muted" onclick="openEdit('${r.id}')">Edit</button>
        <button class="btn btn-danger" onclick="openDelete('${r.id}')">Hapus</button>
      </td>
    `;
        rewardTableBody.appendChild(tr);
    });
}

// CARD TEMPLATE
function renderCard(r) {
    const card = document.createElement("div");
    card.className = "reward-card";

    card.innerHTML = `
    ${r.img ? `<img src="${r.img}" alt="${escapeHtml(r.name)}">` : `<div style="width:100%;height:140px;background:#f3fff3;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#bbb">No Image</div>`}
    <div class="meta">
      <h4>${escapeHtml(r.name)}</h4>
      <div class="points">${r.points} Poin</div>
    </div>
    <p class="desc">${escapeHtml(r.desc || "")}</p>
    <div style="display:flex;gap:8px;align-items:center;justify-content:space-between">
      <div style="font-size:13px;color:#666">Stok: <b>${r.stock}</b></div>
      <div style="display:flex;gap:8px">
        <button class="btn btn-muted" onclick="openEdit('${r.id}')">Edit</button>
        <button class="btn ${r.status === 'active' ? 'btn-primary' : 'btn-muted'}" onclick="toggleStatus('${r.id}')">${r.status === 'active' ? 'Aktif' : 'Nonaktif'}</button>
        <button class="btn btn-danger" onclick="openDelete('${r.id}')">Hapus</button>
      </div>
    </div>
  `;

    return card;
}

// HELPERS
function escapeHtml(s) {
    if (!s) return "";
    return s.replace(/[&<>"']/g, t => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[t]);
}

// OPEN / CLOSE MODAL
function openModalForAdd() {
    editingId = null;
    modalTitle.textContent = "Tambah Reward";
    rewardForm.reset();
    previewImg.style.display = "none";
    inputImage.value = "";
    inputStatus.value = "active";
    modal.style.display = "flex";
}

function openEdit(id) {
    editingId = id;
    const r = rewards.find(x => x.id === id);
    if (!r) return alert("Reward tidak ditemukan.");

    modalTitle.textContent = "Edit Reward";
    inputName.value = r.name;
    inputPoints.value = r.points;
    inputStock.value = r.stock;
    inputDesc.value = r.desc || "";
    inputStatus.value = r.status || "active";

    if (r.img) {
        previewImg.src = r.img;
        previewImg.style.display = "block";
    } else {
        previewImg.style.display = "none";
        previewImg.src = "";
    }

    modal.style.display = "flex";
}

function closeModal() {
    modal.style.display = "none";
    rewardForm.reset();
    previewImg.style.display = "none";
    editingId = null;
}

// IMAGE PREVIEW -> convert to dataURL for storage
function handleImagePreview(e) {
    const f = e.target.files[0];
    if (!f) {
        previewImg.style.display = "none";
        previewImg.src = "";
        return;
    }

    const reader = new FileReader();
    reader.onload = function (evt) {
        previewImg.src = evt.target.result;
        previewImg.style.display = "block";
    };
    reader.readAsDataURL(f);
}

// SAVE (ADD / EDIT)
function saveReward(ev) {
    ev.preventDefault();

    const name = inputName.value.trim();
    const points = Number(inputPoints.value) || 0;
    const stock = Number(inputStock.value) || 0;
    const desc = inputDesc.value.trim();
    const status = inputStatus.value;

    // get image (preview img if provided)
    const imgData = previewImg.src && previewImg.style.display !== "none" ? previewImg.src : "";

    if (!name) return alert("Nama reward wajib diisi.");
    if (points <= 0) return alert("Poin harus lebih dari 0.");
    if (stock < 0) return alert("Stok tidak valid.");

    if (editingId) {
        // edit
        rewards = rewards.map(r => {
            if (r.id === editingId) {
                return {
                    ...r,
                    name,
                    points,
                    stock,
                    desc,
                    img: imgData,
                    status
                };
            }
            return r;
        });
        writeStore(rewards);
        renderAll();
        closeModal();
        alert("Reward berhasil diperbarui.");
    } else {
        // add new
        const newR = {
            id: genId(),
            name,
            points,
            stock,
            desc,
            img: imgData,
            status
        };
        rewards.push(newR);
        writeStore(rewards);
        renderAll();
        closeModal();
        alert("Reward baru berhasil ditambahkan.");
    }
}

// TOGGLE ACTIVE / INACTIVE
function toggleStatus(id) {
    rewards = rewards.map(r => r.id === id ? {
        ...r,
        status: r.status === "active" ? "inactive" : "active"
    } : r);
    writeStore(rewards);
    renderAll();
}

// DELETE FLOW
function openDelete(id) {
    deleteId = id;
    const r = rewards.find(x => x.id === id);
    deleteLabel.textContent = `Hapus reward: "${r ? r.name : ''}"? Tindakan ini tidak dapat dibatalkan.`;
    confirmModal.style.display = "flex";
}

function closeDeleteModal() {
    deleteId = null;
    confirmModal.style.display = "none";
}

function confirmDelete() {
    if (!deleteId) return closeDeleteModal();
    rewards = rewards.filter(r => r.id !== deleteId);
    writeStore(rewards);
    renderAll();
    closeDeleteModal();
    alert("Reward dihapus.");
}

// expose some functions to global for inline onclick (cards)
window.openEdit = openEdit;
window.openDelete = openDelete;
window.toggleStatus = toggleStatus;

// small util
function genId() {
    return "r_" + Math.random().toString(36).substr(2, 9);
}