import DefaultLayout from "@/layouts/default";
import { UserRegisterProps, ErrorResponseType } from "@/types"
import { useRef, useState } from "react";
import { Input, Button, Form, Select, SelectItem } from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";
import { EyeSlashFilledIcon } from "@/icons/EyeSlashFilledIcon";
import { EyeFilledIcon } from "@/icons/EyeFilledIcon";
import { useRegister } from "@/mutations/useAuthMutations";
import { mapApiErrorsToFormErrors } from "@/utils/mapApiErrorsToFormErrors";

export function RegisterPage() {

  const [serverValidationErrors, setServerValidationErrors] = useState<Record<string, string>>({});
  const registrationMutation = useRegister();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const toggleVisibility = () => setIsVisible(!isVisible);

  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const roleRef = useRef<HTMLSelectElement>(null);


  const formRef = useRef<UserRegisterProps>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "ADMIN",
  });

  const animals = [
    { key: "PROPERTY_LISTER", label: "I want to list a room" },
    { key: "PROPERTY_FINDER", label: "I want to find a room" }
  ];


  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const password = passwordRef.current?.value ?? "";
    const firstName = firstNameRef.current?.value ?? "";
    const lastName = lastNameRef.current?.value ?? "";
    const email = emailRef.current?.value ?? "";
    const role = (roleRef.current?.value ?? "PROPERTY_FINDER") as UserRegisterProps["role"];
    formRef.current = { firstName, lastName, email, password, role };
    registrationMutation.mutate(formRef.current, {
      onError: (error: any) => {
        const customError = error?.response?.data as ErrorResponseType;
        setServerValidationErrors(mapApiErrorsToFormErrors(customError))
      },
      onSuccess: () => {
        navigate("/verify")
      }
    });
  };
  const submit =
    registrationMutation.isPending
      ? <Button color="primary" isLoading className="w-full">Registering</Button>
      : <Button color="primary" type="submit" className="w-full">Register</Button>


  return (
    <DefaultLayout>
      <Form
        validationErrors={serverValidationErrors}
        onSubmit={handleFormSubmit}
        className="w-80 px-4 sm:px-0 mx-auto flex-col pt-20 flex-grow flex items-center justify-center"
      >
        <div className="text-lg font-bold mb-4">Welcome to Rumza, Register</div>

        <div className="flex flex-col gap-5 w-full">
          <div className="w-full">
            <Input
              isRequired
              validate={(value) => {
                if (!value) {
                  return "First Name is required.";
                }
                if (value.length < 2) {
                  return "First Name must be at least 2 characters long.";
                }
                return null;
              }}
              size="md"
              id="firstName"
              type="text"
              name="firstName"
              label="First Name"
              placeholder="John"
              ref={firstNameRef}
              defaultValue={formRef.current.firstName}
              className="w-full"
            />
          </div>

          <div className="w-full">
            <Input
              isRequired
              size="md"
              id="lastName"
              validate={(value) => {
                if (!value) {
                  return "Last Name is required.";
                }
                if (value.length < 2) {
                  return "Last Name must be at least 2 characters long.";
                }
                return null;
              }}
              type="text"
              name="lastName"
              label="Last Name"
              placeholder="Doe"
              ref={lastNameRef}
              defaultValue={formRef.current.lastName}
              className="w-full"
            />
          </div>

          <div className="w-md sm:w-full">
            <Input
              id="email"
              type="email"
              name="email"
              label="Email Address"
              placeholder="email@example.com"
              ref={emailRef}
              defaultValue={formRef.current.email}
              className="w-full"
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
            />
          </div>

          <div className="w-full">
            <Input
              id="password"
              size="md"
              type={isVisible ? "text" : "password"}
              name="password"
              label="Password"
              placeholder="Enter Password"
              ref={passwordRef}
              defaultValue={formRef.current.password}
              className="w-full"
              isRequired
              description="Password must be at least 6 characters long."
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

              validate={(value) => {
                if (value.length < 6) {
                  return "Password must be at least 6 characters long";
                }
                if (!/[A-Z]/.test(value)) {
                  return "Password must contain at least one uppercase letter.";
                }
                if (!/[a-z]/.test(value)) {
                  return "Password must contain at least one lowercase letter.";
                }
                if ((value.match(/[^a-z]/gi) || []).length < 1) {
                  return "Password must include at least 1 symbol.";
                }
                return null;
              }}
            />
          </div>


          <div className="w-full">
            <Select
              isRequired
              validate={(value) => {
                if (!value) {
                  return "Please select a role.";
                }
                return null;
              }}
              ref={roleRef}
              size="md"
              className="w-full"
              label="What are you here for ?"
              placeholder="Would you like to list or find a room ?"
            >
              {animals.map((animal) => (

                <SelectItem key={animal.key}>{animal.label}</SelectItem>
              ))}
            </Select>
          </div>
        </div>

        <div className="w-full mt-5 space-y-3">
          {submit}
          <Link to="/login" className="text-sm text-blue-500 block text-center">Already have an account? Login</Link>
          <div className="text-sm text-gray-500 text-center">
            By registering, you agree to our <Link to="/terms" className="text-blue-500">Terms of Service</Link> and <Link to="/privacy" className="text-blue-500">Privacy Policy</Link>.
          </div>
        </div>
      </Form>
    </DefaultLayout>
  )
}