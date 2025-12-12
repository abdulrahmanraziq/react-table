import axios from "axios";
import toast from "react-hot-toast";

const AxiosService = axios.create({
    baseURL:import.meta.env.VITE_BASE_URL,
    headers:{
        'Content-Type':'application/json'
    }
})

export default AxiosService