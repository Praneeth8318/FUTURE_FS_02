const button = document.querySelector("button");

button.addEventListener("click", function () {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const source = document.getElementById("source").value;

    const table = document.querySelector("tbody");

    const row = `
        <tr>
            <td>${name}</td>
            <td>${email}</td>
            <td>${source}</td>
            <td>
                <select>
                    <option>New</option>
                    <option>Contacted</option>
                    <option>Converted</option>
                </select>
            </td>
            <td contenteditable="true">Add note...</td>
        </tr>
    `;

    table.innerHTML += row;

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("source").value = "";
});