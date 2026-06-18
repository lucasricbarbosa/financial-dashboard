import { FieldRoot, FormError, Label } from "./styles";
import type { FieldProps } from "./types";

export type { FieldProps } from "./types";
export { Label, FormError } from "./styles";

/**
 * Labeled form field: a `<Label>`, the control, and an optional error message.
 * The error region is keyed to `${htmlFor}-error`, so the control can reference
 * it via `aria-describedby` for an accessible association.
 */
export function Field({ label, htmlFor, error, children }: FieldProps) {
  return (
    <FieldRoot>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error ? (
        <FormError id={`${htmlFor}-error`} role="alert">
          {error}
        </FormError>
      ) : null}
    </FieldRoot>
  );
}
