import { Input, Button, Form } from "@heroui/react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { UserLoginProps } from "@/types";
import DefaultLayout from "@/layouts/default";
import { EyeSlashFilledIcon } from "@/icons/EyeSlashFilledIcon";
import { EyeFilledIcon } from "@/icons/EyeFilledIcon";
import { useLogin } from "@/mutations/useAuthMutations";
import { toastMessage } from "@/utils/toast-message";
import { mapApiErrorsToFormErrors } from "@/utils/mapApiErrorsToFormErrors";
import { ErrorResponseType } from "@/types";
import { useAuthStore } from "@/store/useAuthStore";

export const LoginPage = () => {
  const loginMutation = useLogin();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [serverValidationErrors, setServerValidationErrors] = useState<
    Record<string, string>
  >({});
  const toggleVisibility = () => setIsVisible(!isVisible);

  const formRef = React.useRef<UserLoginProps>({
    email: "",
    password: "",
  });

  const emailRef = React.useRef<HTMLInputElement>(null);
  const passwordRef = React.useRef<HTMLInputElement>(null);

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const email = emailRef.current?.value ?? "";
    const password = passwordRef.current?.value ?? "";

    formRef.current = { email, password };
    loginMutation.mutate(formRef.current, {
      onSuccess: (data) => {
        useAuthStore.getState().setToken(data.token);
        useAuthStore.getState().setUser(data.user);
        navigate("/dashboard");
        toastMessage({
          heading: "Login Successful",
          description: "Welcome back! You have successfully logged in.",
          variant: "success",
        });
      },
      onError: (error: any) => {
        const customError = error?.response?.data as ErrorResponseType;

        if (customError?.errors) {
          setServerValidationErrors(mapApiErrorsToFormErrors(customError));
        } else {
          toastMessage({
            heading: "Login Failed",
            description: customError?.message || "Something went wrong.",
            variant: "danger",
          });
        }
      },
    });
  };

  const login = loginMutation.isPending ? (
    <Button isLoading className="w-full" color="primary">
      Logging in...
    </Button>
  ) : (
    <Button className="w-full" color="primary" type="submit">
      Login
    </Button>
  );

  return (
    <DefaultLayout>
      <Form
        className="w-80 px-4 sm:px-0 mx-auto flex-col pt-20 flex-grow flex items-center justify-center"
        validationErrors={serverValidationErrors}
        onSubmit={handleFormSubmit}
      >
        <div className="text-lg font-semibold mb-3">Welcome Back, Login</div>
        <div className="w-full mb-3">
          <Input
            ref={emailRef}
            isRequired
            defaultValue={formRef.current.email}
            id="email"
            label="Email"
            name="email"
            placeholder="user@email.com"
            size="md"
            type="email"
            validate={(value) => {
              if (!value) {
                return "Email is required.";
              }
              const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

              if (!emailPattern.test(value)) {
                return "Please enter a valid email address.";
              }

              return null;
            }}
          />
        </div>

        <div className="w-full mb-3">
          <Input
            ref={passwordRef}
            isRequired
            defaultValue={formRef.current.password}
            endContent={
              <button
                aria-label="toggle password visibility"
                className="focus:outline-none"
                type="button"
                onClick={toggleVisibility}
              >
                {isVisible ? (
                  <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                ) : (
                  <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                )}
              </button>
            }
            errorMessage="Please enter your password."
            id="password"
            label="Password"
            name="password"
            placeholder="Enter Password"
            size="md"
            type={isVisible ? "text" : "password"}
          />
        </div>
        {login}
        <Link className="text-sm text-blue-500" to="/register">
          {" "}
          Don't have an account? Register
        </Link>
        <div className="text-sm text-gray-500 mt-2">
          By logging in, you agree to our
          <Link className="text-blue-500" to="/terms">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link className="text-blue-500" to="/privacy">
            Privacy Policy
          </Link>
          .
        </div>
        <div className="text-sm text-gray-500 mt-2">
          <Link className="text-blue-500" to="/forgot-password">
            Forgot Password?
          </Link>
        </div>
      </Form>
    </DefaultLayout>
  );
};
