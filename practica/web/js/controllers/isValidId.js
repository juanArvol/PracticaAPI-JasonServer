function isValidNumericId(id){
    return /^[0-9]+$/.test(id);
}

async function idExists(id){
    let products = await fetchAllProducts();

    return products.some(p => String(p.id) === String(id));
}