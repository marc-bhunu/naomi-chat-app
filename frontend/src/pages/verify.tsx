import DefaultLayout from "@/layouts/default";
import { EmailVerificationCodeType } from "@/types"
import { Form, InputOtp, Button } from "@heroui/react"
import { useRef, useState } from "react"
import { Link } from "react-router-dom";
import { useVerifyUser } from "@/mutations/useAuthMutations";
import { useVerificationCodeResend } from "@/mutations/useAuthMutations";
import { ErrorResponseType } from "@/types";
import { mapApiErrorsToFormErrors } from "@/utils/mapApiErrorsToFormErrors";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/useAuthStore";
import { toastMessage } from "@/utils/toast-message";
import ResendCountdown from "@/components/resendemail";


export function VerifyEmailPage() {

    const otpRef = useRef<HTMLInputElement>(null);
    const email = useAuthStore.getState().user?.email;
    const verificationMutation = useVerifyUser();
    const resendVerificationMutation = useVerificationCodeResend();
    const navigate = useNavigate()
    const [serverValidationErrors, setServerValidationErrors] = useState<Record<string, string>>({});

    const handleResendVerificationCode = () => {
        if (email) {
            resendVerificationMutation.mutate({ email }, {
                onError: (error: any) => {
                    const customError = error?.response?.data as ErrorResponseType;
                    setServerValidationErrors(mapApiErrorsToFormErrors(customError))
                },
                onSuccess: () => {
                    toastMessage({
                        heading: "Verification Code Resent",
                        description: "A new verification code has been sent to your email.",
                        variant: "success"
                    })
                }
            });
        }
    };

    const handleVerify = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const otp = otpRef.current?.value ?? "";
        if (otp && email) {
            const verifyData: EmailVerificationCodeType = {
                email: email,
                verificationCode: otp
            }
            verificationMutation.mutate(
                verifyData, {
                onError: (error: any) => {
                    const customError = error?.response?.data as ErrorResponseType;
                    setServerValidationErrors(mapApiErrorsToFormErrors(customError))
                },
                onSuccess: () => {
                    toastMessage(
                        {
                            heading: "Verification Successful",
                            description: "Your email has been successfully verified. You can now log in to your account.",
                            variant: "success"
                        }
                    )
                    navigate("/login")
                    useAuthStore.getState().setToken(null);
                    useAuthStore.getState().clearAuth();
                }
            }
            )
        }
    };


    const verify =
        verificationMutation.isPending
            ? <Button color="primary" isLoading className="w-full">Verifying</Button>
            : <Button color="primary" type="submit" className="w-full">Verify</Button>


    return (
        <DefaultLayout>
            <Form
                validationErrors={serverValidationErrors}
                onSubmit={handleVerify}
                className="w-80 px-4 sm:px-0 mx-auto flex-col pt-20 flex-grow flex items-center justify-center"
            >
                <div className="text-lg font-bold mb-1 text-center"> Enter the code sent to your email to verify your account.</div>
                <InputOtp
                    isRequired
                    length={6}
                    validate={(value) => {
                        if (value.length !== 6) {
                            return "OTP must be 6 digits";
                        }
                        return undefined;
                    }}
                    ref={otpRef}
                    name="otp"
                    id="otp"
                />

                <div className="w-full mt-5 space-y-3">
                    {verify}
                    <div className="text-sm text-gray-500 text-center">
                        Didn’t get the code?{" "}
                        <ResendCountdown styles="text-blue-500 underline hover:text-blue-700 transition"
                            onResend={() => handleResendVerificationCode()} />
                    </div>
                    <div className="text-sm text-gray-500 text-center">
                        Already have an account?{" "}
                        <Link to="/login" className="text-blue-500 underline hover:text-blue-700 transition">
                            Go back to Login
                        </Link>
                    </div>
                </div>
            </Form>
        </DefaultLayout>
    )
}