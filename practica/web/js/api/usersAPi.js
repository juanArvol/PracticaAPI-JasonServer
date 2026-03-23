const userApi = createApi("users");

const createUserApi = (u) => userApi.create(u);
const fetchAllUsers = () => userApi.getAll();
const fetchUserById = (id) => userApi.getById(id);
const updateUserApi = (id,u) => userApi.update(id,u);
const deleteUserApi = (id) => userApi.delete(id);