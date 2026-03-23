function clearTable(){

let container = document.getElementById("container");
container.innerHTML = "";

}

function renderProduct(product){

let container = document.getElementById("container");

let register = document.createElement("tr");

let cellId = document.createElement("td");
let cellTitle = document.createElement("td");
let cellPrice = document.createElement("td");
let cellActions = document.createElement("td");

cellId.innerText = product.id;
cellTitle.innerText = product.title;
cellPrice.innerText = product.price;

// botón editar
let editBtn = document.createElement("button");
editBtn.className = "btn btn-warning btn-sm me-2";
editBtn.innerText = "Editar";
editBtn.onclick = () => loadProductToEdit(product);

// botón eliminar
let deleteBtn = document.createElement("button");
deleteBtn.className = "btn btn-danger btn-sm";
deleteBtn.innerText = "Eliminar";
deleteBtn.onclick = () => deleteProductController(product.id);

cellActions.appendChild(editBtn);
cellActions.appendChild(deleteBtn);

register.appendChild(cellId);
register.appendChild(cellTitle);
register.appendChild(cellPrice);
register.appendChild(cellActions);

container.appendChild(register);

}
