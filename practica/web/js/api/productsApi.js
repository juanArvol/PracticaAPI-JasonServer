const productApi = createApi("products");

async function createProductApi(p){ return productApi.create(p); }
async function fetchAllProducts(){ return productApi.getAll(); }
async function fetchProductById(id){ return productApi.getById(id); }
async function updateProductApi(id,p){ return productApi.update(id,p); }
async function deleteProductApi(id){ return productApi.delete(id); }