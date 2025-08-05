import axios from "axios";

const apiPorta = "5289";

const apiLocal = `https://localhost:${apiPorta}/api/`;

const apiAzure = "https://apieventhigor-ehaeamgchecdfcbu.brazilsouth-01.azurewebsites.net/api/";

const api2 = "https://apieventrikelme-bfemd7gvh6eshegb.brazilsouth-01.azurewebsites.net/api/";

const api = axios.create({
    baseURL: apiAzure
});

export default api;