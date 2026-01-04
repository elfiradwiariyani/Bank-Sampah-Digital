document.getElementById("btnLogin").onclick = () => {

    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value.trim();

    // ADMIN DEFAULT DATA
    const adminData = {
        username: "admin123",
        password: "adminpass",
        nama: "Administrator",
        email: "admin@banksampah.com",
        role: "Super Admin",
        telp: "081234567890",
        foto: "https://i.imgur.com/4ZQZ4jH.jpeg",
        bergabung: "2024-11-12"
    };

    if (user === adminData.username && pass === adminData.password) {

        // SIMPAN KE LOCALSTORAGE
        localStorage.setItem("adminLogin", "true");
        localStorage.setItem("adminData", JSON.stringify(adminData));

        // ARAHKAN KE DASHBOARD ADMIN
        window.location.href = "admin.html";
    } else {
        alert("❌ Username atau password salah!");
    }
};