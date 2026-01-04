    document.getElementById("filterBtn").addEventListener("click", function () {
        let from = document.getElementById("fromDate").value;
        let to = document.getElementById("toDate").value;

        let items = document.querySelectorAll(".timeline-item");

        items.forEach(item => {
            let dateText = item.querySelector(".tanggal").innerText;

            // Konversi format tanggal Bahasa Indonesia
            // Contoh: "12 Januari 2025"
            let bulanIndo = {
                "Januari": "January",
                "Februari": "February",
                "Maret": "March",
                "April": "April",
                "Mei": "May",
                "Juni": "June",
                "Juli": "July",
                "Agustus": "August",
                "September": "September",
                "Oktober": "October",
                "November": "November",
                "Desember": "December"
            };

            let bagian = dateText.split(" ");
            let tglConverted = `${bagian[0]} ${bulanIndo[bagian[1]]} ${bagian[2]}`;

            let tanggal = new Date(tglConverted);
            let show = true;

            if (from) {
                let fromDate = new Date(from);
                if (tanggal < fromDate) show = false;
            }

            if (to) {
                let toDate = new Date(to);
                if (tanggal > toDate) show = false;
            }

            if (show) {
                item.classList.remove("fade-out");
                item.classList.add("fade-in");
                item.style.display = "flex";
            } else {
                item.classList.remove("fade-in");
                item.classList.add("fade-out");
                setTimeout(() => {
                    item.style.display = "none";
                }, 200);
            }
        });
    });

    document.getElementById("resetBtn").addEventListener("click", function () {
        document.getElementById("fromDate").value = "";
        document.getElementById("toDate").value = "";

        let items = document.querySelectorAll(".timeline-item");

        items.forEach(item => {
            item.style.display = "flex";
            item.classList.add("fade-in");
        });
    });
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