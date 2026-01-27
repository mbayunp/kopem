import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // pastikan sesuai route backend
});

// attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// refresh token jika expired
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err.response?.status === 403) {
      try {
        const refresh = localStorage.getItem("refreshToken");
        const res = await axios.post("http://localhost:5000/api/auth/refresh-token", null, {
          headers: { "x-refresh-token": refresh },
        });
        localStorage.setItem("token", res.data.token);
        err.config.headers.Authorization = `Bearer ${res.data.token}`;
        return axios(err.config);
      } catch (e) {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        window.location.href = "/login";
      }
    }
    return Promise.reject(err);
  }
);

export default api;
