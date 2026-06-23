/** The kind of feedback a toast conveys — drives its color, icon, and a11y role. */
export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastOptions {
  description?: string;
  duration?: number;
}

export interface ToastInput extends ToastOptions {
  variant: ToastVariant;
  title: string;
}

export interface Toast {
  id: string;
  variant: ToastVariant;
  title: string;
  description?: string;
  duration: number;
}

export interface ToastApi {
  show: (input: ToastInput) => string;
  success: (title: string, options?: ToastOptions) => string;
  error: (title: string, options?: ToastOptions) => string;
  warning: (title: string, options?: ToastOptions) => string;
  info: (title: string, options?: ToastOptions) => string;
}

export interface ToastContextValue {
  toasts: Toast[];
  toast: ToastApi;
  dismiss: (id: string) => void;
  dismissAll: () => void;
}

export interface StyledToastProps {
  $variant: ToastVariant;
  $leaving: boolean;
}
