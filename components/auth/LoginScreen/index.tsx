"use client";

import { BrandPanel } from "../BrandPanel";
import { LoginForm } from "../LoginForm";
import { FormPane, Screen } from "./styles";

/**
 * Split-screen login layout from the Meridian design: the form sits on the
 * left and a branded marketing panel on the right. The panel hides below the
 * `lg` breakpoint, leaving a clean single-column form on mobile.
 */
export function LoginScreen() {
  return (
    <Screen>
      <FormPane>
        <LoginForm />
      </FormPane>
      <BrandPanel />
    </Screen>
  );
}
