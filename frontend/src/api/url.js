import axios from "axios";

const BACKEND_URL = axios.create({
  baseURL:
    "https://notevault-1-fuwp.onrender.com/api/v1" ||
    "http://localhost:4001/api/v1/noteapp",
});
export default BACKEND_URL;
