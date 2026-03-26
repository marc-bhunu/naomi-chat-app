import DefaultLayout from "@/layouts/default";
import { Input, Button, Form } from "@heroui/react";
import React, { useState } from "react";
import { ResetPasswordProps, ErrorResponseType } from "@/types";
import { Link, useNavigate, useParams } from "react-router-dom";
import { EyeSlashFilledIcon } from "@/icons/EyeSlashFilledIcon";
import { EyeFilledIcon } from "@/icons/EyeFilledIcon";
import { toastMessage } from "@/utils/toast-message";
import { mapApiErrorsToFormErrors } from "@/utils/mapApiErrorsToFormErrors";
import { useResetPassword } from "@/mutations/useAuthMutations";

export const ResetPasswordPage = () => {
    const navigate = useNavigate();
    const resetPasswordMutation = useResetPassword();
    const { token } = useParams<{ token: string }>();
    const [isVisible, setIsVisible] = useState(false);
    const [serverValidationErrors, setServerValidationErrors] = useState<Record<string, string>>({});
    const toggleVisibility = () => setIsVisible(!isVisible);

    const formRef = React.useRef<ResetPasswordProps>({
        password: "",
        token: token || ""
    });

    const passwordRef = React.useRef<HTMLInputElement>(null);
    const confirmPasswordRef = React.useRef<HTMLInputElement>(null);

    const handleFormSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        const password = passwordRef.current?.value ?? "";
        const confirmPassword = confirmPasswordRef.current?.value ?? "";
        if (password !== confirmPassword) {
            setServerValidationErrors({ confirmPassword: "Passwords do not match." });
            return;
        }

        formRef.current = { password, token: token || "" };

        resetPasswordMutation.mutate(formRef.current, {
            onError: (error: any) => {
                const customError = error?.response?.data as ErrorResponseType;
                setServerValidationErrors(mapApiErrorsToFormErrors(customError));
            },
            onSuccess: () => {
                toastMessage({
                    heading: "Reset Password Successful",
                    description: "Your password has been successfully reset.",
                    variant: "success"
                });
                navigate("/login");
            }
        });
    };

    const resetPassword =
        resetPasswordMutation.isPending ? (
            <Button color="primary" isLoading className="w-full">
                Resetting Password...
            </Button>
        ) : (
            <Button color="primary" type="submit" className="w-full">
                Reset Password
            </Button>
        );

    return (
        <DefaultLayout>
            <Form
                validationErrors={serverValidationErrors}
                onSubmit={handleFormSubmit}
                className="w-80 px-4 sm:px-0 mx-auto flex-col pt-20 flex-grow flex items-center justify-center"
            >
                <div className="text-lg font-semibold mb-3">Reset Password</div>

                <div className="w-full mb-3">
                    <Input
                        isRequired
                        validate={(value) => {
                            if (value.length < 6) return "Password must be at least 6 characters long.";
                            if (!/[A-Z]/.test(value)) return "Password must contain at least one uppercase letter.";
                            if (!/[a-z]/.test(value)) return "Password must contain at least one lowercase letter.";
                            if ((value.match(/[^a-zA-Z0-9]/g) || []).length < 1) return "Password must include at least one symbol.";
                            return null;
                        }}
                        size="md"
                        id="new-password"
                        type={isVisible ? "text" : "password"}
                        name="password"
                        label="New Password"
                        placeholder="Enter New Password"
                        ref={passwordRef}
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
                    />
                </div>

                <div className="w-full mb-3">
                    <Input
                        isRequired
                        validate={(value) => {
                            if (!value) return "Confirm New Password is required.";
                            if (value !== passwordRef.current?.value) return "Passwords do not match.";
                            return null;
                        }}
                        size="md"
                        id="confirm-password"
                        type={isVisible ? "text" : "password"}
                        name="confirmPassword"
                        label="Confirm New Password"
                        placeholder="Confirm New Password"
                        ref={confirmPasswordRef}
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
                    />
                </div>

                {resetPassword}

                <Link to="/register" className="text-sm text-blue-500">
                    Don't have an account? Register
                </Link>
                <div className="text-sm text-gray-500 mt-2">
                    By logging in, you agree to our
                    <Link to="/terms" className="text-blue-500">
                        Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="text-blue-500">
                        Privacy Policy
                    </Link>
                    .
                </div>
                <div className="text-sm text-gray-500 mt-2">
                    <Link to="/forgot-password" className="text-blue-500">
                        Forgot Password?
                    </Link>
                </div>
            </Form>
        </DefaultLayout>
    );
};
