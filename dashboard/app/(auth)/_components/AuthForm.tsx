"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SubmitEventHandler } from "react";

interface IAuthForm {
    title: string;
    description: string;
    buttonLabel: string;
    onSubmit: SubmitEventHandler<HTMLFormElement>;
    onReset: () => void;
    children: React.ReactNode;
}

function AuthForm({
    title,
    description,
    buttonLabel,
    onSubmit,
    onReset,
    children,
}: IAuthForm) {
    return (
        <>
            <div className="mb-6">
                <h1 className="text-2xl font-semibold tracking-tight">
                    {title}
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                    {description}
                </p>
            </div>

            <form className="flex flex-col gap-4" onSubmit={onSubmit}>
                {children}

                <Button type="submit" className="w-full mt-2">
                    {buttonLabel}
                </Button>

                <Button
                    type="reset"
                    variant="ghost"
                    className="w-full"
                    onClick={onReset}
                >
                    Reset
                </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link
                    href="/register"
                    className="font-medium text-primary hover:underline"
                >
                    Sign up
                </Link>
            </p>
        </>
    );
}

export default AuthForm;
