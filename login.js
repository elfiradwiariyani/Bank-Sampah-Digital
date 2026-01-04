function login() {
    let email = document.getElementById("email").value.trim();
    let pass = document.getElementById("password").value.trim();
    let errorBox = document.getElementById("errorBox");

    // Clear error dulu
    errorBox.style.display = "none";
    errorBox.innerHTML = "";

    // Contoh akun 
    let validEmail = "elfiradwiariyani@gmail.com";
    let validPass = "123456";

    if (email === "" || pass === "") {
        errorBox.innerHTML = "Semua field wajib diisi!";
        errorBox.style.display = "block";
        return;
    }

    if (email !== validEmail || pass !== validPass) {
        errorBox.innerHTML = "Email atau password salah! Periksa kembali.";
        errorBox.style.display = "block";
        return;
    }

    // Login berhasil
    window.location.href = "adpl.html";
}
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