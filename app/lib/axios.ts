import axios from "axios";

const api = axios.create({
  baseURL: "https://ababilb2b.ir",
  timeout: 15000,
  headers: { Accept: "application/json" },
});

export default api;
