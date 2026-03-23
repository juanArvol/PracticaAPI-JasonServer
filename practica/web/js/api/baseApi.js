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

        let res = await fetch(API_URL + endpoint);

        if(!res.ok){
            throw new Error("Error: " + res.status);
        }

        return await res.json();
    }

    return {
        getAll: () => request(),
        getById: (id) => request("/" + id),
        create: (data) => request("", "POST", data),
        update: (id,data) => request("/" + id, "PUT", data),
        delete: (id) => request("/" + id, "DELETE")
    };
}