function createApi(resource){

    const API_URL = "http://localhost:3000/" + resource;

    async function request(endpoint="", method="GET", data=null){
        let options = {
            method,
            headers: { "Content-Type":"application/json" }
        };

        if(data){
            options.body = JSON.stringify(data);
        }

        let res = await fetch(API_URL + endpoint, options);

        if(!res.ok){
            throw new Error("Error: " + res.status);
        }

        return await res.json();
    }

    return {
        getAll: () => request(),
        getById: (id) => request("/" + String(id)),
        create: (data) => request("", "POST", {
            ...data,
            id: String(data.id) // 🔥 tu fix
        }),
        update: (id,data) => request("/" + String(id), "PUT", {
            ...data,
            id: String(id)
        }),
        delete: (id) => request("/" + String(id), "DELETE")
    };
}