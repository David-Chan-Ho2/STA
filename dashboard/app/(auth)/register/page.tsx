"use client";

import AuthForm from "@/app/(auth)/_components/AuthForm";
import EmailInput from "@/app/(auth)/_components/EmailInput";
import PasswordInput from "@/app/(auth)/_components/PasswordInput";
import { useAuth } from "@/context/AuthContext";
import { useForm } from "@/hooks/useForm";
import { IRegister } from "@/types/auth.types";
import { redirect } from "next/navigation";

function RegisterPage() {
    const defaultForm: IRegister = {
        email: "",
        password: "",
        confirmPassword: "",
    };

    const { register } = useAuth();

    const handleSubmit = async (form: IRegister) => {
        register(form);
        redirect("/login");
    };

    const { form, onChange, onSubmit, onReset } = useForm<IRegister>({
        defaultForm,
        handleSubmit,
    });

    return (
        <AuthForm
            title="Welcome"
            description="Create a new account"
            buttonLabel="Register"
            onSubmit={onSubmit}
            onReset={onReset}
        >
            <EmailInput value={form.email} onChange={onChange} />
            <PasswordInput
                value={form.password}
                onChange={onChange}
                name="password"
                label="Password"
            />
            <PasswordInput
                value={form.confirmPassword}
                onChange={onChange}
                name="confirmPassword"
                label="Confirm Password"
            />
        </AuthForm>
    );
}

export default RegisterPage;
