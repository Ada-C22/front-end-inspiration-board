import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect, beforeEach } from "vitest";
import axios from "axios";
import App from "../App.jsx";
import "@testing-library/jest-dom";

vi.mock("axios");

describe("App component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("loads and displays boards on initial render", async () => {
    axios.get.mockResolvedValueOnce({
      data: [{ board_id: 1, title: "Japan Trip", owner: "Angelyn" }],
    });

    render(<App />);

    expect(await screen.findByText("Japan Trip")).toBeInTheDocument();
  });

  it("toggles the new board form visibility", async () => {
    const user = userEvent.setup();
    axios.get.mockResolvedValueOnce({
      data: [{ board_id: 1, title: "Japan Trip", owner: "Angelyn" }],
    });

    render(<App />);

    const toggleButton = screen.getByRole("button", { name: /hide form/i });
    await user.click(toggleButton);

    expect(
      screen.getByRole("button", { name: /show form/i }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/create board/i)).not.toBeInTheDocument();
  });

  it("loads and displays cards when a board is selected", async () => {
    const user = userEvent.setup();
    axios.get
      .mockResolvedValueOnce({
        data: [{ board_id: 1, title: "Japan Trip", owner: "Angelyn" }],
      })
      .mockResolvedValueOnce({
        data: { board_id: 1, title: "Japan Trip", owner: "Angelyn" },
      })
      .mockResolvedValueOnce({
        data: [
          {
            card_id: 10,
            message: "Visit Kyoto",
            image_url: null,
            likes_count: 2,
          },
        ],
      });

    render(<App />);

    const boardButton = await screen.findByRole("button", {
      name: /japan trip/i,
    });
    await user.click(boardButton);

    expect(await screen.findByText("Visit Kyoto")).toBeInTheDocument();
    expect(screen.getByText(/curated by/i)).toBeInTheDocument();
  });

  it("creates a new board and displays it", async () => {
    const user = userEvent.setup();
    axios.get.mockResolvedValueOnce({ data: [] });
    axios.post.mockResolvedValueOnce({
      data: { board_id: 2, title: "Italy Trip", owner: "Angelyn" },
    });
    render(<App />);

    const boardTitleInput = screen.getByLabelText(/board title/i);
    const boardOwnerInput = screen.getByLabelText(/board owner/i);
    const createBoardButton = screen.getByRole("button", {
      name: /create board/i,
    });
    await user.type(boardTitleInput, "Italy Trip");
    await user.type(boardOwnerInput, "Angelyn");
    await user.click(createBoardButton);

    expect(await screen.findByText("Italy Trip")).toBeInTheDocument();
  });

  it("creates a new card and displays it", async () => {
    const user = userEvent.setup();
    axios.get
      .mockResolvedValueOnce({
        data: [{ board_id: 2, title: "Italy Trip", owner: "Angelyn" }],
      })
      .mockResolvedValueOnce({
        data: { board_id: 2, title: "Italy Trip", owner: "Angelyn" },
      })
      .mockResolvedValueOnce({ data: [] });
    axios.post.mockResolvedValueOnce({
      data: {
        card_id: 20,
        message: "Eat ramen",
        image_url: null,
        likes_count: 0,
      },
    });
    render(<App />);
    const boardButton = await screen.findByRole("button", {
      name: /italy trip/i,
    });
    await user.click(boardButton);
    const cardTitleInput = await screen.findByPlaceholderText(
      /where would you love to travel/i,
    );
    await user.type(cardTitleInput, "Eat Ramen");
    const createCardButton = screen.getByRole("button", { name: /add card/i });
    await user.click(createCardButton);

    expect(await screen.findByText("Eat ramen")).toBeInTheDocument();
  });

  it("likes a card and deletes it", async () => {
    const user = userEvent.setup();
    axios.get
      .mockResolvedValueOnce({
        data: [{ board_id: 2, title: "Italy Trip", owner: "Angelyn" }],
      })
      .mockResolvedValueOnce({
        data: { board_id: 2, title: "Italy Trip", owner: "Angelyn" },
      })
      .mockResolvedValueOnce({
        data: [
          {
            card_id: 10,
            message: "Visit Kyoto",
            image_url: null,
            likes_count: 2,
          },
        ],
      });
    axios.patch.mockResolvedValueOnce({
      data: {
        card_id: 10,
        message: "Visit Kyoto",
        image_url: null,
        likes_count: 3,
      },
    });
    axios.delete.mockResolvedValueOnce({});
    render(<App />);
    const boardButton = await screen.findByRole("button", {
      name: /italy trip/i,
    });
    await user.click(boardButton);
    await screen.findByRole("button", { name: /like visit kyoto/i });

    const likeButton = screen.getByRole("button", {
      name: /like visit kyoto/i,
    });
    await user.click(likeButton);
    expect(await screen.findByText("3")).toBeInTheDocument();

    const deleteButton = screen.getByRole("button", { name: /delete/i });
    await user.click(deleteButton);

    await waitFor(() =>
      expect(screen.queryByText("Visit Kyoto")).not.toBeInTheDocument(),
    );
  });
});
