"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { X } from "lucide-react";

import { variantIcon } from "./icons";
import {
  Body,
  CloseButton,
  Description,
  IconWrap,
  Title,
  ToastCard,
} from "./styles";
import type { Toast } from "./types";

/** Exit animation length — must match the `slideOut` keyframe in `styles.ts`. */
const EXIT_MS = 200;

interface ToastItemProps {
  toast: Toast;
  onDismiss: (id: string) => void;
}

/**
 * A single toast. Owns its auto-dismiss timer so the timer pauses while the
 * pointer hovers (giving users time to read) and plays an exit animation before
 * the provider drops it from the queue. Errors/warnings are announced
 * assertively; success/info politely.
 */
export function ToastItem({ toast, onDismiss }: ToastItemProps) {
  const { id, variant, title, description, duration } = toast;
  const [leaving, setLeaving] = useState(false);
  const autoTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const exitTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const close = useCallback(() => {
    clearTimeout(autoTimer.current);
    setLeaving(true);
    exitTimer.current = setTimeout(() => onDismiss(id), EXIT_MS);
  }, [id, onDismiss]);

  const startAutoDismiss = useCallback(() => {
    if (duration <= 0 || leaving) return;
    autoTimer.current = setTimeout(close, duration);
  }, [close, duration, leaving]);

  // Arm the auto-dismiss on mount and clear timers on unmount.
  useEffect(() => {
    startAutoDismiss();
    return () => {
      clearTimeout(autoTimer.current);
      clearTimeout(exitTimer.current);
    };
  }, [startAutoDismiss]);

  const Icon = variantIcon[variant];
  const assertive = variant === "error" || variant === "warning";

  return (
    <ToastCard
      $variant={variant}
      $leaving={leaving}
      role={assertive ? "alert" : "status"}
      aria-live={assertive ? "assertive" : "polite"}
      onMouseEnter={() => clearTimeout(autoTimer.current)}
      onMouseLeave={startAutoDismiss}
    >
      <IconWrap $variant={variant} aria-hidden>
        <Icon size={18} />
      </IconWrap>

      <Body>
        <Title>{title}</Title>
        {description ? <Description>{description}</Description> : null}
      </Body>

      <CloseButton
        type="button"
        onClick={close}
        aria-label="Dismiss notification"
      >
        <X size={16} aria-hidden />
      </CloseButton>
    </ToastCard>
  );
}
