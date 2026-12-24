import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect } from "vitest";
import NewBoardForm from "../components/NewBoardForm.jsx";
import "@testing-library/jest-dom";

describe("NewBoardForm component", () => {
  it("renders title input, owner input, and submit button", () => {
    render(<NewBoardForm onAddBoardCallback={vi.fn()} />);

    expect(screen.getByLabelText(/board title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/board owner/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /create board/i }),
    ).toBeInTheDocument();
  });

  it("submits form data and clears inputs", async () => {
    const user = userEvent.setup();
    const onAddBoardCallback = vi.fn();

    render(<NewBoardForm onAddBoardCallback={onAddBoardCallback} />);

    const titleInput = screen.getByLabelText(/board title/i);
    const ownerInput = screen.getByLabelText(/board owner/i);
    const submitButton = screen.getByRole("button", { name: /create board/i });

    await user.type(titleInput, "Italy Trip");
    await user.type(ownerInput, "Angelyn");
    await user.click(submitButton);

    expect(onAddBoardCallback).toHaveBeenCalledTimes(1);
    expect(onAddBoardCallback).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Italy Trip",
        owner: "Angelyn",
      }),
    );

    expect(titleInput).toHaveValue("");
    expect(ownerInput).toHaveValue("");
  });

  it("does not submit when required fields are empty", async () => {
    const user = userEvent.setup();
    const onAddBoardCallback = vi.fn();

    render(<NewBoardForm onAddBoardCallback={onAddBoardCallback} />);

    const submitButton = screen.getByRole("button", { name: /create board/i });
    await user.click(submitButton);

    expect(onAddBoardCallback).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent(
      /please enter both a board title and owner/i,
    );
  });
});
