"use client";

import AuthForm from "@/app/(auth)/_components/AuthForm";
import EmailInput from "@/app/(auth)/_components/EmailInput";
import PasswordInput from "@/app/(auth)/_components/PasswordInput";
import { useAuth } from "@/context/AuthContext";
import { useForm } from "@/hooks/useForm";
import { ILogin } from "@/types/auth.types";
import { redirect } from "next/navigation";

function LoginPage() {
    const defaultForm: ILogin = {
        email: "",
        password: "",
    };

    const { login } = useAuth();

    const handleSubmit = async (form: ILogin) => {
        await login(form);
        redirect("/dashboard");
    };

    const { form, remember, onChange, onSubmit, onReset, onRemember } =
        useForm<ILogin>({
            defaultForm,
            handleSubmit,
        });

    return (
        <AuthForm
            title="Welcome back"
            description="Log in to your STA account"
            buttonLabel="Log in"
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
            <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
                <input
                    type="checkbox"
                    checked={remember}
                    onChange={onRemember}
                    className="rounded"
                />
                Remember me
            </label>
        </AuthForm>
    );
}

export default LoginPage;
