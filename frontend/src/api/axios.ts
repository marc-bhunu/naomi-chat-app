import axios from "axios";

import { useAuthStore } from "@/store/useAuthStore";

const baseAxios = axios.create({
  baseURL: "http://localhost:8080/api/v1",
  withCredentials: true,
  timeout: 30000,
});

baseAxios.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

baseAxios.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    if (
      (error.response?.status === 401 || error.response?.status === 403) &&
      !originalRequest._retry &&
      originalRequest.url !== "/auth/login"
    ) {
      originalRequest._retry = true;
      let retryCount = 0;
      const maxRetries = 1;

      while (retryCount < maxRetries) {
        try {
          const res = await axios.post(
            "http://localhost:8080/api/v1/auth/refresh-token",
            {},
            { withCredentials: true },
          );

          if (!res.data?.token) {
            throw new Error("No token in refresh response");
          } else {
            const newToken = res.data.token;

            useAuthStore.getState().setToken(newToken);
            originalRequest.headers.Authorization = `Bearer ${newToken}`;

            return baseAxios(originalRequest);
          }
        } catch (err) {
          retryCount++;
          if (retryCount === maxRetries) {
            useAuthStore.getState().clearAuth();
            window.location.href = "/login";

            return Promise.reject(err);
          }
        }
      }
    }

    return Promise.reject(error);
  },
);

export default baseAxios;
