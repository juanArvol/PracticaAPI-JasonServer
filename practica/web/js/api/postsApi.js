const postApi = createApi("posts");

const createPostApi = (p) => postApi.create(p);
const fetchAllPosts = () => postApi.getAll();
const fetchPostById = (id) => postApi.getById(id);
const updatePostApi = (id,p) => postApi.update(id,p);
const deletePostApi = (id) => postApi.delete(id);