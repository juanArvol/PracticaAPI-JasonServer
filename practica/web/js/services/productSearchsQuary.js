async function getAllProducts(){

    let products = await fetchAllProducts();

    products = sortProductsById(products); // 🔥 ORDENA

    clearTable();

    products.forEach(product => {
        renderProduct(product);
    });
}

async function getFindByIdProduct(id){
    if(!id){
        alert("Debe ingresar un ID");
        return; 
    }

    try{
        let product = await fetchProductById(id);

        clearTable();
        renderProduct(product);

    }catch{
        alert("Producto no encontrado");
        clearTable();
    }
}