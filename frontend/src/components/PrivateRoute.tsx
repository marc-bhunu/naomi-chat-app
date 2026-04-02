import { Navigate, Outlet } from "react-router-dom";
import { FC, PropsWithChildren, useEffect, useState } from "react";
import { Spinner } from "@heroui/react";
import { useAuthStore } from "@/store/useAuthStore";
import { REFRESH_TOKEN_URL } from "@/config/api";
import axios from "axios";

export const CheckUserLoggedIn = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const accessToken = useAuthStore.getState().accessToken;

  useEffect(() => {
    const checkAuth = async () => {
      if (!accessToken) {
        try {
          const res = await axios.post(
            REFRESH_TOKEN_URL,
            {},
            { withCredentials: true },
          );

          if (res.data?.token) {
            useAuthStore.getState().setToken(res.data?.token);
            useAuthStore.getState().setUser(res.data?.user);
            setIsAuthenticated(true);
          } else {
            setIsAuthenticated(false);
          }
        } catch (error) {
          setIsAuthenticated(false);
        }
      } else {
        setIsAuthenticated(true);
      }
      setIsLoading(false);
    };

    checkAuth();
  }, [accessToken]);

  return { isAuthenticated, isLoading };
};

const PrivateRoute: FC<PropsWithChildren> = () => {
  const { isAuthenticated, isLoading } = CheckUserLoggedIn();

  if (isLoading) {
    return <Spinner />;
  }

  return isAuthenticated ? <Outlet /> : <Navigate replace to="/login" />;
};

export default PrivateRoute;
