function openEdit() {
    popup.style.display = "flex";

    nameInput.value = nameDisplay.innerText;
    emailInput.value = emailDisplay.innerText;
    phoneInput.value = phoneDisplay.innerText;
    addressInput.value = addressDisplay.innerText;
    districtInput.value = districtDisplay.innerText;
    cityInput.value = cityDisplay.innerText;
    provinceInput.value = provinceDisplay.innerText;
}

function closeEdit() {
    popup.style.display = "none";
}

function saveEdit() {
    nameDisplay.innerText = nameInput.value;
    emailDisplay.innerText = emailInput.value;
    phoneDisplay.innerText = phoneInput.value;
    addressDisplay.innerText = addressInput.value;
    districtDisplay.innerText = districtInput.value;
    cityDisplay.innerText = cityInput.value;
    provinceDisplay.innerText = provinceInput.value;

    document.getElementById("nameDisplay2").innerText = nameInput.value;
    document.getElementById("emailDisplay2").innerText = emailInput.value;

    closeEdit();
}

function changePhoto(event) {
    profileImg.src = URL.createObjectURL(event.target.files[0]);
}

function openLogout() {
    logoutPopup.style.display = "flex";
}

function closeLogout() {
    logoutPopup.style.display = "none";
}

function logout() {
    // Contoh redirect ke halaman login
    window.location.href = "login.html";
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