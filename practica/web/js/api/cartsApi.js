const cartApi = createApi("carts");

const createCartApi = (c) => cartApi.create(c);
const fetchAllCarts = () => cartApi.getAll();
const fetchCartById = (id) => cartApi.getById(id);
const updateCartApi = (id,c) => cartApi.update(id,c);
const deleteCartApi = (id) => cartApi.delete(id);