function createCrudController(api, renderFn){

    async function getAll(){
        let data = await api.getAll();
        clearTable();
        data.forEach(renderFn);
    }

    async function getById(id){
        if(!id){
            alert("Debe ingresar un ID");
            return;
        }

        try{
            let item = await api.getById(id);
            clearTable();
            renderFn(item);
        }catch{
            alert("No encontrado");
            clearTable();
        }
    }

    async function create(item){
        await api.create(item);
        alert("Creado correctamente");
        getById(item.id);
    }

    async function update(id,item){
        await api.update(id,item);
        alert("Actualizado");
        getById(id);
    }

    async function remove(id){
        if(!confirm("¿Eliminar?")) return;

        await api.delete(id);
        alert("Eliminado");
        getAll();
    }

    return { getAll, getById, create, update, remove };
}