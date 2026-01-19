const form = document.getElementById("UserDetails");
const arName = document.getElementById("ARname");
const enName = document.getElementById("Ename");
const dateofBirth = document.getElementById("date");
const gender = document.getElementById("gender");
const summary = document.getElementById("text");
const tableBody = document.querySelector("#recordsTable tbody");
let editingRow = null;
form.addEventListener("submit", function (e) {

    e.preventDefault();
    const arValue = arName.value;
    const enValue = enName.value;
    const genderValue = gender.value;
    const dobValue = dateofBirth.value;
    const summaryValue = summary.value;
    if (editingRow) {
        editingRow.cells[0].textContent = arValue;
        editingRow.cells[1].textContent = enValue;
        editingRow.cells[2].textContent = genderValue;
        editingRow.cells[3].textContent = dobValue;
        editingRow = null;
    } else {
        const newRow = document.createElement("tr");
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "editButton";
        

        editBtn.addEventListener("click", function () {
            editingRow = newRow;
            arName.value = newRow.cells[0].textContent;
            enName.value = newRow.cells[1].textContent;
            gender.value = newRow.cells[2].textContent;
            dateofBirth.value = newRow.cells[3].textContent;
        });
        newRow.innerHTML = `
    <td>${arValue}</td>
    <td>${enValue}</td>
    <td>${genderValue}</td>
    <td>${dobValue}</td>
    `;
        const actionCell = document.createElement("td")
        actionCell.appendChild(editBtn);
        newRow.appendChild(actionCell);

        tableBody.appendChild(newRow);
    }
    form.reset();


});
