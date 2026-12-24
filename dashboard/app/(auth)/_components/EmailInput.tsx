import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import React from "react";

function EmailInput({ ...props }: React.ComponentProps<"input">) {
    return (
        <Field>
            <FieldLabel htmlFor="email-input">Email</FieldLabel>
            <InputGroup>
                <InputGroupInput
                    id="email-input"
                    name="email"
                    placeholder="you@email.com"
                    type="email"
                    {...props}
                />
            </InputGroup>
        </Field>
    );
}

export default EmailInput;
