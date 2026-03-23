async function getNextAvailableId(){

    let products = await fetchAllProducts();

    let ids = products.map(p => Number(p.id));

    ids.sort((a,b) => a-b);

    let expectedId = 1;

    for(let id of ids){
        if(id !== expectedId){
            return expectedId;
        }
        expectedId++;
    }

    return expectedId;
}