"use client";
import { Field, FieldLabel } from "@/components/ui/field";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import React, { useState } from "react";

interface IPasswordInput extends React.ComponentProps<"input"> {
    label: string;
}

function PasswordInput({ name, label, ...props }: IPasswordInput) {
    const [show, setShow] = useState(false);

    const onShow = () => setShow(!show);

    return (
        <Field>
            <FieldLabel htmlFor={`${name}-input`}>{label}</FieldLabel>
            <InputGroup>
                <InputGroupInput
                    id={`${name}-input`}
                    name={name}
                    placeholder="••••••••"
                    type={show ? "text" : "password"}
                    {...props}
                />
                <InputGroupAddon
                    className="cursor-pointer"
                    onClick={onShow}
                    align="inline-end"
                >
                    {show ? <EyeIcon size={16} /> : <EyeOffIcon size={16} />}
                </InputGroupAddon>
            </InputGroup>
        </Field>
    );
}

export default PasswordInput;
