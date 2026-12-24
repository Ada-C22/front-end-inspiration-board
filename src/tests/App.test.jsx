import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect, beforeEach } from "vitest";
import axios from "axios";
import App from "../App.jsx";
import "@testing-library/jest-dom";

vi.mock("axios");

describe("App component", () => {
  beforeEach(() => {
    vi.resetAllMocks();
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

    expect(await screen.findByText("Japan Trip")).toBeInTheDocument();

    const toggleButton = screen.getByRole("button", { name: /hide form/i });
    await user.click(toggleButton);

    expect(toggleButton).toHaveAttribute("aria-expanded", "false");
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
      name: /^japan trip/i,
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
        message: "Eat Ramen",
        image_url: null,
        likes_count: 0,
      },
    });

    render(<App />);

    const boardButton = await screen.findByRole("button", {
      name: /^italy trip/i,
    });
    await user.click(boardButton);

    const cardTitleInput = await screen.findByPlaceholderText(
      /where would you love to travel/i,
    );
    await user.type(cardTitleInput, "Eat Ramen");

    const createCardButton = screen.getByRole("button", { name: /add card/i });
    await user.click(createCardButton);

    expect(await screen.findByText("Eat Ramen")).toBeInTheDocument();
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
      name: /^italy trip/i,
    });
    await user.click(boardButton);

    const likeButton = await screen.findByRole("button", {
      name: /like visit kyoto/i,
    });
    await user.click(likeButton);
    expect(await screen.findByText("3")).toBeInTheDocument();

    const deleteButton = screen.getByRole("button", {
      name: /delete visit kyoto/i,
    });
    await user.click(deleteButton);

    await waitFor(() =>
      expect(screen.queryByText("Visit Kyoto")).not.toBeInTheDocument(),
    );
  });

  it("sorts cards by ID, alphabetically, and by number of likes", async () => {
    const user = userEvent.setup();

    const mockBoard = {
      board_id: 1,
      title: "Dream Trips",
      owner: "Angelyn",
    };

    const mockCards = [
      { card_id: 2, message: "Zebra", likes_count: 1, image_url: null },
      { card_id: 1, message: "Apple", likes_count: 3, image_url: null },
      { card_id: 3, message: "Mango", likes_count: 5, image_url: null },
    ];

    axios.get.mockImplementation((url) => {
      if (url.endsWith("/boards")) {
        return Promise.resolve({ data: [mockBoard] });
      }
      if (url.endsWith(`/boards/${mockBoard.board_id}`)) {
        return Promise.resolve({ data: mockBoard });
      }
      if (url.endsWith(`/boards/${mockBoard.board_id}/cards`)) {
        return Promise.resolve({ data: mockCards });
      }
      return Promise.reject(new Error(`Unexpected URL: ${url}`));
    });

    render(<App />);

    const boardButton = await screen.findByText("Dream Trips");
    await user.click(boardButton);

    const initialCards = await screen.findAllByText(/Apple|Mango|Zebra/);
    expect(initialCards.map((el) => el.textContent)).toEqual([
      "Apple",
      "Zebra",
      "Mango",
    ]);

    const sortSelect = screen.getByRole("combobox", {
      name: /sort inspiration cards/i,
    });
    await user.selectOptions(sortSelect, "alphabetical");

    const alphaCards = screen.getAllByText(/Apple|Mango|Zebra/);
    expect(alphaCards.map((el) => el.textContent)).toEqual([
      "Apple",
      "Mango",
      "Zebra",
    ]);

    await user.selectOptions(sortSelect, "likes_count");

    const likedCards = screen.getAllByText(/Apple|Mango|Zebra/);
    expect(likedCards.map((el) => el.textContent)).toEqual([
      "Mango",
      "Apple",
      "Zebra",
    ]);
  });
});
