const text = "Halo Elfira! 👋";
let i = 0;

function typing() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 70);
    }
}
typing();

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