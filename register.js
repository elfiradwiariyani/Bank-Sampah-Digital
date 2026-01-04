function showRegister() {
    const box = document.getElementById("registerBox");
    box.classList.remove("hidden");
    box.scrollIntoView({
        behavior: "smooth"
    });
}

function togglePass(id) {
    let input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}

function register() {
    if (regPass.value !== regPass2.value) {
        alert("Password tidak cocok!");
        return;
    }
    successPopup.style.display = "flex";
}

function goLogin() {
    window.location.href = "login.html";
}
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