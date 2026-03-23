function sortProductsById(products){
    return products.sort((a,b) => Number(a.id) - Number(b.id));
}