"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";

import { createPortal } from "react-dom";

import { ToastItem } from "./ToastItem";
import { Viewport } from "./styles";
import type { Toast, ToastApi, ToastContextValue, ToastInput } from "./types";

/** Default lifetime for a toast before it auto-dismisses. */
const DEFAULT_TOAST_DURATION = 5000;

/** Cap the visible stack so a burst of toasts can't flood the viewport. */
const MAX_VISIBLE = 4;

const ToastContext = createContext<ToastContextValue | null>(null);

/**
 * App-wide toast boundary. Holds the toast queue and exposes an ergonomic
 * `toast` API via `useToast()`. Mount it once, high in the tree (inside the
 * ThemeProvider so toasts inherit the design tokens), and it survives client
 * navigations — so a toast fired right before `router.replace` still shows on
 * the destination page.
 *
 * The toasts render through a portal on `document.body`, escaping any
 * `overflow`/`transform` ancestor that would otherwise clip a fixed element.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idCounter = useRef(0);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const dismissAll = useCallback(() => setToasts([]), []);

  const push = useCallback((input: ToastInput) => {
    const id = `toast-${idCounter.current++}`;
    const next: Toast = {
      id,
      variant: input.variant,
      title: input.title,
      description: input.description,
      duration: input.duration ?? DEFAULT_TOAST_DURATION,
    };
    setToasts((prev) => [...prev, next].slice(-MAX_VISIBLE));
    return id;
  }, []);

  // Stable API object with a generic `show` plus per-variant shorthands.
  const toast = useMemo<ToastApi>(
    () => ({
      show: (input) => push(input),
      success: (title, options) =>
        push({ variant: "success", title, ...options }),
      error: (title, options) => push({ variant: "error", title, ...options }),
      warning: (title, options) =>
        push({ variant: "warning", title, ...options }),
      info: (title, options) => push({ variant: "info", title, ...options }),
    }),
    [push],
  );

  const value = useMemo<ToastContextValue>(
    () => ({ toasts, toast, dismiss, dismissAll }),
    [toasts, toast, dismiss, dismissAll],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toasts.length > 0 &&
        createPortal(
          <Viewport aria-label="Notifications">
            {toasts.map((t) => (
              <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
            ))}
          </Viewport>,
          document.body,
        )}
    </ToastContext.Provider>
  );
}

/** Access the toast API. Must be called under a `<ToastProvider>`. */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within <ToastProvider>.");
  }
  return ctx;
}
