import { render, screen } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";
import BoardList from "../components/BoardList.jsx";
import "@testing-library/jest-dom";

describe("BoardList component", () => {
  const boardList = [
    { board_id: 1, title: "Japan Trip", owner: "Angelyn" },
    { board_id: 2, title: "Italy Trip", owner: "Angelyn" },
  ];

  it("renders all boards and the count badge", () => {
    render(
      <BoardList
        boards={boardList}
        getSelectedBoardCards={vi.fn()}
        handleDeleteBoard={vi.fn()}
      />,
    );

    expect(screen.getByLabelText("2 boards")).toBeInTheDocument();
    expect(screen.getByText("Japan Trip")).toBeInTheDocument();
    expect(screen.getByText("Italy Trip")).toBeInTheDocument();
  });

  it("marks the matching selectedBoard as selected", () => {
    render(
      <BoardList
        boards={boardList}
        getSelectedBoardCards={vi.fn()}
        handleDeleteBoard={vi.fn()}
        selectedBoard={boardList[0]}
      />,
    );

    const selectedBoardButton = screen.getByRole("button", {
      name: /^japan trip/i,
    });
    const notSelectedBoardButton = screen.getByRole("button", {
      name: /^italy trip/i,
    });

    expect(selectedBoardButton).toHaveClass("selected");
    expect(selectedBoardButton).toHaveAttribute("aria-pressed", "true");
    expect(notSelectedBoardButton).not.toHaveClass("selected");
    expect(notSelectedBoardButton).toHaveAttribute("aria-pressed", "false");
  });

  it("renders an empty message when there are no boards", () => {
    render(
      <BoardList
        boards={[]}
        getSelectedBoardCards={vi.fn()}
        handleDeleteBoard={vi.fn()}
      />,
    );

    expect(screen.getByLabelText("0 boards")).toBeInTheDocument();
    expect(screen.getByText(/no travel boards yet/i)).toBeInTheDocument();
  });
});
