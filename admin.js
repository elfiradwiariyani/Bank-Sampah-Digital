document.addEventListener("DOMContentLoaded", () => {

    // Dummy data sementara (nanti diganti database)
    const dataAdmin = {
        pending: 8,
        users: 120,
        reward: 15,
        sampah: 10
    };

    document.getElementById("pendingCount").textContent = dataAdmin.pending + " Setoran";
    document.getElementById("userCount").textContent = dataAdmin.users + " User";
    document.getElementById("rewardCount").textContent = dataAdmin.reward + " Item";
    document.getElementById("sampahCount").textContent = dataAdmin.sampah + " Jenis";
});