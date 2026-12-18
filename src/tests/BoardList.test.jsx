import { render, screen } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";
import BoardList from "../components/BoardList.jsx";
import "@testing-library/jest-dom";

describe("BoardList component", () => {
  it("renders all boards and the count badge", () => {
    const boardList = [
      { board_id: 1, title: "Japan Trip", owner: "Angelyn" },
      { board_id: 2, title: "Italy Trip", owner: "Angelyn" },
    ];
    render(<BoardList boards={boardList} onSelectBoard={vi.fn()} />);
    expect(screen.getByText("2")).toBeInTheDocument();

    expect(screen.getByText("Japan Trip")).toBeInTheDocument();

    expect(screen.getByText("Italy Trip")).toBeInTheDocument();
  });

  it("marks the matching selectedBoard as selected", () => {
    const boardList = [
      { board_id: 1, title: "Japan Trip", owner: "Angelyn" },
      { board_id: 2, title: "Italy Trip", owner: "Angelyn" },
    ];
    const selectedBoard = boardList[0];
    render(
      <BoardList
        boards={boardList}
        onSelectBoard={vi.fn()}
        selectedBoard={selectedBoard}
      />,
    );
    const selectedBoardButton = screen.getByRole("button", {
      name: /japan trip/i,
    });
    const notSelectedBoardButton = screen.getByRole("button", {
      name: /italy trip/i,
    });
    expect(selectedBoardButton).toHaveClass("selected");
    expect(notSelectedBoardButton).not.toHaveClass("selected");
  });
});
