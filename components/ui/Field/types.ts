import type { ReactNode } from "react";

export interface FieldProps {
  /** Visible label text. */
  label: string;
  /** id of the control this label points at (and the error is keyed off). */
  htmlFor: string;
  /** Validation message; when present the error region renders. */
  error?: string;
  /** The control (e.g. an `<Input />`). */
  children: ReactNode;
}
