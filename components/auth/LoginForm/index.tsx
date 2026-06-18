"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button, Field, Input, Logo } from "@/components";
import { loginSchema, useLogin } from "@/features/auth";
import type { LoginValues } from "@/features/auth";

import {
  Brand,
  BrandName,
  Disclaimer,
  Fields,
  Form,
  FormBanner,
  Heading,
  Submit,
  Subtitle,
} from "./styles";

/**
 * The login form (Meridian design). Form state + validation come from
 * react-hook-form + zod; the actual "sign in" side effects live in `useLogin`,
 * keeping this component focused on presentation and wiring.
 */
export function LoginForm() {
  const { login, isPending, error: formError } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
    defaultValues: { email: "", password: "" },
  });

  const busy = isPending || isSubmitting;

  return (
    <Form onSubmit={handleSubmit(login)} noValidate>
      <Brand>
        <Logo size={38} aria-hidden />
        <BrandName>BIX Financial</BrandName>
      </Brand>

      <Heading>Sign in to your account</Heading>
      <Subtitle>
        Access your financial overview, balances, and transaction analytics.
      </Subtitle>

      <Fields>
        <Field
          label="Email address"
          htmlFor="email"
          error={errors.email?.message}
        >
          <Input
            id="email"
            type="email"
            inputSize="lg"
            placeholder="you@company.com"
            autoComplete="username"
            hasError={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
        </Field>

        <Field
          label="Password"
          htmlFor="password"
          error={errors.password?.message}
        >
          <Input
            id="password"
            type="password"
            inputSize="lg"
            placeholder="••••••••"
            autoComplete="current-password"
            hasError={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
          />
        </Field>
      </Fields>

      {formError ? (
        <FormBanner role="alert">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v4" />
            <path d="M12 16h.01" />
          </svg>
          <span>{formError}</span>
        </FormBanner>
      ) : null}

      <Submit>
        <Button type="submit" size="lg" fullWidth loading={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </Button>
      </Submit>

      <Disclaimer>Demo — use any email and a 6+ character password.</Disclaimer>
    </Form>
  );
}
