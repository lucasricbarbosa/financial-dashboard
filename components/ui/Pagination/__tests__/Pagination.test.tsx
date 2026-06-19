import userEvent from "@testing-library/user-event";

import { renderWithTheme, screen } from "@/test/test-utils";

import { Pagination } from "../index";

describe("Pagination", () => {
  it("renders nothing for a single page", () => {
    const { container } = renderWithTheme(
      <Pagination page={1} pageCount={1} onPageChange={() => {}} />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("shows three page numbers with the current one marked", () => {
    renderWithTheme(
      <Pagination page={5} pageCount={10} onPageChange={() => {}} />,
    );

    // Window centers on the current page: 4, 5, 6.
    expect(screen.getByRole("button", { name: "Page 4" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 6" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 5" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("keeps three numbers at the boundaries", () => {
    const { rerender } = renderWithTheme(
      <Pagination page={1} pageCount={10} onPageChange={() => {}} />,
    );
    expect(screen.getByRole("button", { name: "Page 1" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 3" })).toBeInTheDocument();

    rerender(<Pagination page={10} pageCount={10} onPageChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Page 8" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 10" })).toBeInTheDocument();
  });

  it("disables First/Previous on the first page and Next/Last on the last", () => {
    const { rerender } = renderWithTheme(
      <Pagination page={1} pageCount={5} onPageChange={() => {}} />,
    );
    expect(screen.getByRole("button", { name: "First page" })).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Previous page" }),
    ).toBeDisabled();
    expect(screen.getByRole("button", { name: "Next page" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Last page" })).toBeEnabled();

    rerender(<Pagination page={5} pageCount={5} onPageChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Last page" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "First page" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Previous page" })).toBeEnabled();
  });

  it("navigates from each control", async () => {
    const user = userEvent.setup();
    const onPageChange = jest.fn();
    renderWithTheme(
      <Pagination page={5} pageCount={10} onPageChange={onPageChange} />,
    );

    await user.click(screen.getByRole("button", { name: "First page" }));
    expect(onPageChange).toHaveBeenLastCalledWith(1);

    await user.click(screen.getByRole("button", { name: "Previous page" }));
    expect(onPageChange).toHaveBeenLastCalledWith(4);

    await user.click(screen.getByRole("button", { name: "Page 6" }));
    expect(onPageChange).toHaveBeenLastCalledWith(6);

    await user.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPageChange).toHaveBeenLastCalledWith(6);

    await user.click(screen.getByRole("button", { name: "Last page" }));
    expect(onPageChange).toHaveBeenLastCalledWith(10);
  });
});
