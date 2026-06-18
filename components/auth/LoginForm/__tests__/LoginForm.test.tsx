import userEvent from "@testing-library/user-event";

import { renderWithTheme, screen, waitFor } from "@/test/test-utils";

import { LoginForm } from "../index";

// Mock the App Router so `useLogin`'s redirect is observable and inert.
const replace = jest.fn();
const refresh = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({ replace, refresh }),
}));

beforeEach(() => {
  replace.mockClear();
  refresh.mockClear();
  document.cookie = "bix_session=; Path=/; Max-Age=0";
});

describe("LoginForm", () => {
  it("renders the fields and the demo disclaimer", () => {
    renderWithTheme(<LoginForm />);

    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /sign in/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/use any email and a 6\+ character password/i),
    ).toBeInTheDocument();
  });

  it("shows validation errors when submitting an invalid form", async () => {
    const user = userEvent.setup();
    renderWithTheme(<LoginForm />);

    await user.click(screen.getByRole("button", { name: /sign in/i }));

    expect(await screen.findByText("Email is required")).toBeInTheDocument();
    expect(await screen.findByText("Password is required")).toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });

  it("validates the email format and password length", async () => {
    const user = userEvent.setup();
    renderWithTheme(<LoginForm />);

    await user.type(screen.getByLabelText(/email address/i), "nope");
    await user.type(screen.getByLabelText(/password/i), "123");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    expect(
      await screen.findByText("Enter a valid email address"),
    ).toBeInTheDocument();
    expect(
      await screen.findByText("Password must be at least 6 characters"),
    ).toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });

  it("shows the loading state and redirects on a valid submit", async () => {
    const user = userEvent.setup();
    renderWithTheme(<LoginForm />);

    await user.type(
      screen.getByLabelText(/email address/i),
      "user@company.com",
    );
    await user.type(screen.getByLabelText(/password/i), "secret123");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    // Button flips into its loading state (disabled + "Signing in…").
    const submitButton = await screen.findByRole("button", {
      name: /signing in/i,
    });
    expect(submitButton).toBeDisabled();

    // After the fake latency, the session is set and we navigate to "/".
    await waitFor(() => expect(replace).toHaveBeenCalledWith("/"), {
      timeout: 3000,
    });
    expect(document.cookie).toContain("bix_session=");
  });
});
