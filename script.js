document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("allocationForm");
    const tableBody = document.querySelector("#resultTable tbody");

    function loadData() {
        const data = JSON.parse(localStorage.getItem("subjectAllocations")) || [];
        tableBody.innerHTML = "";

        data.forEach(row => {
            tableBody.innerHTML += `
                <tr>
                    <td>${row.faculty}</td>
                    <td>${row.subject}</td>
                    <td>${row.semester}</td>
                </tr>`;
        });
    }

    if (form) {
        form.addEventListener("submit", e => {
            e.preventDefault();

            const entry = {
                faculty: document.getElementById("faculty").value,
                subject: document.getElementById("subject").value,
                semester: document.getElementById("semester").value
            };

            const data = JSON.parse(localStorage.getItem("subjectAllocations")) || [];
            data.push(entry);

            localStorage.setItem("subjectAllocations", JSON.stringify(data));

            loadData();
            alert("Subject Allocated Successfully!");
        });
    }

    loadData();
});
