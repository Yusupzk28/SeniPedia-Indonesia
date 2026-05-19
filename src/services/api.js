// Import library axios 
import axios from "axios";
// Membuat instance axios dengan konfigurasi kustom default
const api = axios.create({
  // Menetapkan Base URL
  baseURL: "https://6a0ca0015aa893e1015c2641.mockapi.io/senipedia",
});
// Mengekspor instance variabel 'api'
export default api;