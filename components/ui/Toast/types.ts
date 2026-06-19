/** The kind of feedback a toast conveys — drives its color, icon, and a11y role. */
export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastOptions {
  /** Optional secondary line rendered under the title. */
  description?: string;
  /**
   * Auto-dismiss delay in milliseconds. Pass `0` to keep the toast until the
   * user closes it. Defaults to `DEFAULT_TOAST_DURATION`.
   */
  duration?: number;
}

/** Everything needed to enqueue a toast through the bare `toast(...)` call. */
export interface ToastInput extends ToastOptions {
  variant: ToastVariant;
  title: string;
}

/** A live toast as held in the provider's queue. */
export interface Toast {
  id: string;
  variant: ToastVariant;
  title: string;
  description?: string;
  duration: number;
}

/**
 * Toast API surface: a generic `show({ variant, title })` plus one shorthand
 * per variant (`toast.success("Saved")`). Each call returns the new toast's id
 * for programmatic dismissal. New helpers can be added without touching
 * existing call sites.
 */
export interface ToastApi {
  show: (input: ToastInput) => string;
  success: (title: string, options?: ToastOptions) => string;
  error: (title: string, options?: ToastOptions) => string;
  warning: (title: string, options?: ToastOptions) => string;
  info: (title: string, options?: ToastOptions) => string;
}

export interface ToastContextValue {
  toasts: Toast[];
  /** Enqueue a toast; returns its id so it can be dismissed programmatically. */
  toast: ToastApi;
  /** Remove a single toast by id. */
  dismiss: (id: string) => void;
  /** Clear every active toast. */
  dismissAll: () => void;
}

/** Transient prop consumed by the styled layer (never forwarded to the DOM). */
export interface StyledToastProps {
  $variant: ToastVariant;
  $leaving: boolean;
}
