import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect } from "vitest";
import Board from "../components/Board.jsx";
import "@testing-library/jest-dom";

describe("Board component", () => {
  it("renders board details and selected state", async () => {
    const board = { board_id: 1, title: "Japan Trip", owner: "Angelyn" };

    render(<Board board={board} isSelected={true} onSelectBoard={vi.fn()} />);
    expect(screen.getByText(/owner: angelyn/i)).toBeInTheDocument();
    expect(screen.getByText("Japan Trip")).toBeInTheDocument();
    expect(screen.getByText("✓")).toBeInTheDocument();

    const boardButton = screen.getByRole("button");
    expect(boardButton).toHaveClass("selected");
  });

  it("calls onSelectBoard with the board object on click", async () => {
    const user = userEvent.setup();
    const onSelectBoard = vi.fn();
    const board = { board_id: 1, title: "Japan Trip", owner: "Angelyn" };
    render(<Board board={board} onSelectBoard={onSelectBoard} />);
    const boardButton = screen.getByRole("button");
    await user.click(boardButton);

    expect(onSelectBoard).toHaveBeenCalledTimes(1);
    expect(onSelectBoard).toHaveBeenCalledWith(board);
  });
});
