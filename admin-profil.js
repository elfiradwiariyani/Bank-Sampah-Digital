let admin = JSON.parse(localStorage.getItem("adminData"));

// SET PROFILE DATA
document.getElementById("fotoProfil").src = admin.foto;
document.getElementById("namaAdmin").textContent = admin.nama;
document.getElementById("emailAdmin").textContent = admin.email;
document.getElementById("roleAdmin").textContent = admin.role;
document.getElementById("usernameAdmin").textContent = admin.username;
document.getElementById("telpAdmin").textContent = admin.telp;
document.getElementById("joinDate").textContent = admin.bergabung;

// LOGOUT
document.getElementById("btnLogout").onclick = () => {
    localStorage.clear();
    window.location.href = "admin-login.html";
};

// EDIT PROFIL
const modalEdit = document.getElementById("modalEditProfil");
document.getElementById("btnEditProfil").onclick = () => {
    modalEdit.style.display = "flex";

    document.getElementById("editNama").value = admin.nama;
    document.getElementById("editEmail").value = admin.email;
    document.getElementById("editTelp").value = admin.telp;
};

document.getElementById("closeEditProfil").onclick = () => {
    modalEdit.style.display = "none";
};

// SIMPAN EDITAN
document.getElementById("saveEditProfil").onclick = () => {
    admin.nama = document.getElementById("editNama").value;
    admin.email = document.getElementById("editEmail").value;
    admin.telp = document.getElementById("editTelp").value;

    const f = document.getElementById("editFoto").files[0];
    if (f) {
        const reader = new FileReader();
        reader.onload = e => {
            admin.foto = e.target.result;
            updateProfile();
        };
        reader.readAsDataURL(f);
    } else {
        updateProfile();
    }
};

function updateProfile() {
    localStorage.setItem("adminData", JSON.stringify(admin));

    document.getElementById("fotoProfil").src = admin.foto;
    document.getElementById("namaAdmin").textContent = admin.nama;
    document.getElementById("emailAdmin").textContent = admin.email;
    document.getElementById("telpAdmin").textContent = admin.telp;

    modalEdit.style.display = "none";
    alert("Profil berhasil diperbarui!");
}

// GANTI PASSWORD
const modalPass = document.getElementById("modalPassword");

document.getElementById("btnChangePass").onclick = () => {
    modalPass.style.display = "flex";
};

document.getElementById("closePassModal").onclick = () => {
    modalPass.style.display = "none";
};

document.getElementById("savePassword").onclick = () => {
    let oldp = document.getElementById("oldPass").value;
    let newp = document.getElementById("newPass").value;
    let conf = document.getElementById("confirmPass").value;

    if (oldp !== admin.password) return alert("Password lama salah!");
    if (newp !== conf) return alert("Konfirmasi password tidak cocok!");

    admin.password = newp;
    localStorage.setItem("adminData", JSON.stringify(admin));

    modalPass.style.display = "none";
    alert("Password berhasil diganti!");
};