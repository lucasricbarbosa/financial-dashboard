import "styled-components";

import type { Theme } from "./theme";

/**
 * Augments styled-components' `DefaultTheme` with our concrete theme shape,
 * so `${({ theme }) => theme.colors.primary}` is fully typed and autocompleted
 * everywhere — no `any`, no manual generics.
 */
declare module "styled-components" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- module augmentation: DefaultTheme must be an interface to merge with the library's declaration.
  export interface DefaultTheme extends Theme {}
}
