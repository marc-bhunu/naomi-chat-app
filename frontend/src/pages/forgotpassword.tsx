import DefaultLayout from "@/layouts/default";
import { Input, Button, Form } from "@heroui/react";
import React, { useState } from "react";
import { ForgotPasswordProps } from "@/types";
import { Link } from "react-router-dom";
import { toastMessage } from "@/utils/toast-message";
import { mapApiErrorsToFormErrors } from "@/utils/mapApiErrorsToFormErrors";
import { ErrorResponseType } from "@/types";
import { useForgotPassword } from "@/mutations/useAuthMutations";

export function ForgotPasswordPage() {
    const forgotPasswordMutation = useForgotPassword();
    const [serverValidationErrors, setServerValidationErrors] = useState<Record<string, string>>({});

    const formRef = React.useRef<ForgotPasswordProps>({
        email: ""
    });

    const emailRef = React.useRef<HTMLInputElement>(null);

    const handleFormSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        const email = emailRef.current?.value ?? "";
        emailRef.current?.focus();
        formRef.current = { email };
        forgotPasswordMutation.mutate(formRef.current, {
            onError: (error: any) => {
                const customError = error?.response?.data as ErrorResponseType;
                setServerValidationErrors(mapApiErrorsToFormErrors(customError))
            },
            onSuccess: () => {
                toastMessage(
                    {
                        heading: "Reset Link Sent",
                        description: "Please check your email for the password reset link.",
                        variant: "success"
                    }
                )
            }
        });
    };

    const forgotPassword =
        forgotPasswordMutation.isPending
            ? <Button color="primary" isLoading className="w-full">Sending Link...</Button>
            : <Button color="primary" type="submit" className="w-full">Send</Button>

    return (
        <DefaultLayout>
            <Form
                validationErrors={serverValidationErrors}
                onSubmit={handleFormSubmit}
                className="w-80 px-4 sm:px-0 mx-auto flex-col pt-20 flex-grow flex items-center justify-center"
            >

                <div className="text-lg font-semibold mb-3">Enter email to reset password</div>
                <div className="w-full mb-3">
                    <Input
                        isRequired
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
                        size="md"
                        id="email"
                        type="email"
                        name="email"
                        label="Email"
                        placeholder="user@email.com"
                        ref={emailRef}
                        defaultValue={formRef.current.email}
                    />
                </div>

                {forgotPassword}
                <Link to="/register" className="text-sm text-blue-500"> Don't have an account? Register</Link>
                <div className="text-sm text-gray-500 mt-2">By logging in, you agree to our<Link to="/terms" className="text-blue-500">Terms of Service</Link> and <Link to="/privacy" className="text-blue-500">Privacy Policy</Link>.
                </div>
            </Form>
        </DefaultLayout>
    );
}