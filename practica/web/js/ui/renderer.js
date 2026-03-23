function clearTable(){
    document.getElementById("container").innerHTML = "";
}

function renderItem(item){

    let container = document.getElementById("container");

    let row = document.createElement("tr");

    Object.keys(item).forEach(key => {
        let td = document.createElement("td");
        td.innerText = item[key];
        row.appendChild(td);
    });

    let actions = document.createElement("td");

    let delBtn = document.createElement("button");
    delBtn.className = "btn btn-danger btn-sm";
    delBtn.innerText = "Eliminar";

    delBtn.onclick = () => window.controller.remove(item.id);

    actions.appendChild(delBtn);

    row.appendChild(actions);
    container.appendChild(row);
}