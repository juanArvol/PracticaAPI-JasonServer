// CREATE
async function createProduct(){

    let id = document.getElementById("createId").value;
    let title = document.getElementById("title").value;
    let price = document.getElementById("price").value;

    let product = {
        title: title,
        price: Number(price)
    };

    if(id === ""){
        product.id = await getNextAvailableId();
    }else{
        product.id = Number(id);
    }

    if(await idExists(product.id)){
        alert("Ese ID ya existe");
        return;
    }

    await createProductApi(product);

    alert("Producto creado correctamente");

    getFindByIdProduct(product.id);

    document.getElementById("createId").value = "";
    document.getElementById("title").value = "";
    document.getElementById("price").value = "";
}
// SEARCH
function searchBy(){

    let id = document.getElementById("idFilter").value;

    if(id === ""){
        getAllProducts();
    }else{
        getFindByIdProduct(id);
    }
}
// UPDATE
async function updateProduct(){

    let id = document.getElementById("updateId").value;
    let title = document.getElementById("updateTitle").value;
    let price = document.getElementById("updatePrice").value;

    let product = {
        title: title,
        price: Number(price)
    };

    await updateProductApi(id,product);

    alert("Producto actualizado correctamente");

    getFindByIdProduct(id);
}
// DELETE
async function deleteProductController(id){
    if(!id){
        alert("Debes ingresar un ID");
        return;
    }
    let confirmDelete = confirm("¿Seguro que quieres eliminar este producto?");
    if(!confirmDelete) return;

    try{

        await fetchProductById(id); // verificar existencia

        await deleteProductApi(id);

        alert("Producto eliminado correctamente");

        getAllProducts();

    }catch(error){

        alert("El producto ya no existe");

        getAllProducts();

    }
}