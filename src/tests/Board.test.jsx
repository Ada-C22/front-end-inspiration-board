import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect } from "vitest";
import Board from "../components/Board.jsx";
import "@testing-library/jest-dom";

describe("Board component", () => {
  const board = { board_id: 1, title: "Japan Trip", owner: "Angelyn" };

  it("renders board details and selected state", () => {
    render(
      <Board
        board={board}
        isSelected={true}
        getSelectedBoardCards={vi.fn()}
        handleDeleteBoard={vi.fn()}
      />,
    );

    expect(screen.getByText(/owner: angelyn/i)).toBeInTheDocument();
    expect(screen.getByText("Japan Trip")).toBeInTheDocument();
    expect(screen.getByText("✓")).toBeInTheDocument();

    const boardButton = screen.getByRole("button", { name: /^japan trip/i });
    expect(boardButton).toHaveClass("selected");
    expect(boardButton).toHaveAttribute("aria-pressed", "true");
  });

  it("calls getSelectedBoardCards with the board object on click", async () => {
    const user = userEvent.setup();
    const getSelectedBoardCards = vi.fn();

    render(
      <Board
        board={board}
        getSelectedBoardCards={getSelectedBoardCards}
        handleDeleteBoard={vi.fn()}
      />,
    );

    const boardButton = screen.getByRole("button", { name: /^japan trip/i });
    await user.click(boardButton);

    expect(getSelectedBoardCards).toHaveBeenCalledTimes(1);
    expect(getSelectedBoardCards).toHaveBeenCalledWith(board);
  });

  it("calls handleDeleteBoard with the board_id on delete click", async () => {
    const user = userEvent.setup();
    const handleDeleteBoard = vi.fn();

    render(
      <Board
        board={board}
        getSelectedBoardCards={vi.fn()}
        handleDeleteBoard={handleDeleteBoard}
      />,
    );

    const deleteButton = screen.getByRole("button", {
      name: /delete japan trip board/i,
    });
    await user.click(deleteButton);

    expect(handleDeleteBoard).toHaveBeenCalledTimes(1);
    expect(handleDeleteBoard).toHaveBeenCalledWith(board.board_id);
  });
});
