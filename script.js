
let faults = JSON.parse(localStorage.getItem("faults") || "[]");

const form = document.getElementById("faultForm");
const faultList = document.getElementById("faultList");

// Yeni arıza kaydı ekleme
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const computer = document.getElementById("computer").value.trim();
    const description = document.getElementById("description").value.trim();

    if (!computer || !description) {
        alert("Lütfen tüm alanları doldurunuz.");
        return;
    }

    const fault = {
        id: Date.now(),
        computer: computer,
        category: document.getElementById("category").value,
        description: description,
        date: new Date().toLocaleDateString("tr-TR"),
        status: "Bekliyor"
    };

    faults.push(fault);
    saveFaults();
    displayFaults();
    form.reset();
});

// Kayıtları tarayıcıya kaydetme
function saveFaults() {
    localStorage.setItem("faults", JSON.stringify(faults));
}

// Arıza kayıtlarını listeleme
function displayFaults() {
    faultList.replaceChildren();

    faults.forEach(function (fault) {
        const row = document.createElement("tr");

        const values = [
            fault.computer,
            fault.category,
            fault.description,
            fault.date,
            fault.status
        ];

        values.forEach(function (value, index) {
            const cell = document.createElement("td");
            cell.textContent = value;

            if (index === 4) {
                cell.className = fault.status === "Çözüldü"
                    ? "completed" : "waiting";
            }

            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        if (fault.status !== "Çözüldü") {
            const solveButton = document.createElement("button");
            solveButton.textContent = "Çöz";
            solveButton.className = "solve";
            solveButton.onclick = () => resolveFault(fault.id);
            actions.appendChild(solveButton);
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Sil";
        deleteButton.className = "delete";
        deleteButton.onclick = () => deleteFault(fault.id);

        actions.appendChild(deleteButton);
        row.appendChild(actions);
        faultList.appendChild(row);
    });

    updateStatistics();
}

// Arızayı çözüldü olarak işaretleme
function resolveFault(id) {
    const fault = faults.find(item => item.id === id);

    if (fault) {
        fault.status = "Çözüldü";
        saveFaults();
        displayFaults();
    }
}

// Arıza kaydını silme
function deleteFault(id) {
    if (confirm("Bu kaydı silmek istediğinize emin misiniz?")) {
        faults = faults.filter(item => item.id !== id);
        saveFaults();
        displayFaults();
    }
}

// İstatistikleri güncelleme
function updateStatistics() {
    document.getElementById("total").textContent = faults.length;

    document.getElementById("pending").textContent =
        faults.filter(item => item.status === "Bekliyor").length;

    document.getElementById("resolved").textContent =
        faults.filter(item => item.status === "Çözüldü").length;
}

displayFaults();
