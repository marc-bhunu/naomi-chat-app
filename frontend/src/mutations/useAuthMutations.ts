import { useMutation } from "@tanstack/react-query";
import axios from "axios";

import baseAxios from "@/api/axios";
import { useAuthStore } from "@/store/useAuthStore";
import {
  UserLoginProps,
  ForgotPasswordProps,
  ForgotPasswordRequest,
  UserRegisterProps,
  RegisterResponseType,
  ResetPasswordProps,
  ResetPasswordResponse,
  ResendEmailVerificationRequest,
  ResendEmailVerificationResponse,
  EmailVerificationCodeType,
  EmailVerificationResponseType,
  RefreshTokenResponse,
} from "@/types";

interface User {
  firstName?: string;
  lastName?: string;
  email: string;
  role: string;
  enabled: boolean;
  profile: boolean;
}
export const useLogin = () => {
  return useMutation({
    mutationFn: async ({
                         email,
                         password,
                       }: UserLoginProps): Promise<{ token: string; user: User }> => {
      const { data } = await baseAxios.post("/auth/authenticate", {
        email,
        password,
      });

      return data;
    },
  });
};

export const useLogout = () =>
    useMutation({
      mutationFn: async () => {
        await baseAxios.post("/auth/logout", {});
      },
      onSuccess: () => {
        useAuthStore.getState().clearAuth();
        window.location.href = "/login";
      },
    });

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: async ({
                         email,
                       }: ForgotPasswordRequest): Promise<ForgotPasswordProps> => {
      const { data } = await baseAxios.post("/auth/forgot-password", { email });

      if (!data || !data.message) {
        throw new Error("Login failed: No verification code received");
      }

      return data;
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: async ({ firstName, lastName, email, password, role }: UserRegisterProps): Promise<RegisterResponseType> => {
      const { data } = await baseAxios.post("/auth/register", { firstName, lastName, email, password, role });

      if (!data || !data.token) {
        throw new Error("User registration failed");
      }

      return data;
    },
    onSuccess: (data) => {
      useAuthStore.getState().setToken(data.token);
      useAuthStore.getState().setUser(data.user);
    },
  });
};


export const useResetPassword = () => {
  return useMutation({
    mutationFn: async ({
                         password,
                         token,
                       }: ResetPasswordProps): Promise<ResetPasswordResponse> => {
      const { data } = await baseAxios.post("/auth/reset-password", {
        password,
        token,
      });

      if (!data || !data.message) {
        throw new Error("Reset password failed: No message received");
      }

      return data;
    },
  });
};

export const useVerificationCodeResend = () => {
  return useMutation({
    mutationFn: async ({
                         email,
                       }: ResendEmailVerificationRequest): Promise<ResendEmailVerificationResponse> => {
      const { data } = await baseAxios.post("/auth/resend-verification-code", {
        email,
      });

      if (!data || !data.verificationCode) {
        throw new Error("Login failed: No verification code received");
      }

      return data;
    },
  });
};

export const useVerifyUser = () => {
  return useMutation({
    mutationFn: async ({
                         email,
                         verificationCode,
                       }: EmailVerificationCodeType): Promise<EmailVerificationResponseType> => {
      const { data } = await baseAxios.post("/auth/verify", {
        email,
        verificationCode,
      });

      if (!data || !data.verified) {
        throw new Error("User verification failed");
      }

      return data;
    },
  });
};

export const useRefreshToken = () => {
  return useMutation({
    mutationFn: async (): Promise<RefreshTokenResponse> => {
      const { data } = await axios.post(
          "/auth/refresh-token",
          {},
          { withCredentials: true },
      );

      return data;
    },
  });
};
