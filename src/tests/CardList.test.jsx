import { render, screen } from "@testing-library/react";
import { vi, describe, it, expect } from "vitest";
import CardList from "../components/CardList.jsx";
import "@testing-library/jest-dom";

describe("CardList component", () => {
  it("renders all cards in the list", () => {
    const cards = [
      {
        card_id: 10,
        message: "Visit Kyoto",
        image_url: null,
        likes_count: 2,
      },
      {
        card_id: 11,
        message: "Eat ramen in Tokyo",
        image_url: null,
        likes_count: 5,
      },
    ];

    render(
      <CardList
        cards={cards}
        handleLike={vi.fn()}
        handleDeleteCard={vi.fn()}
      />,
    );

    expect(screen.getByText("Visit Kyoto")).toBeInTheDocument();
    expect(screen.getByText("Eat ramen in Tokyo")).toBeInTheDocument();
  });

  it("renders no cards when the list is empty", () => {
    render(
      <CardList cards={[]} handleLike={vi.fn()} handleDeleteCard={vi.fn()} />,
    );

    expect(
      screen.queryByRole("button", { name: /like/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /delete/i }),
    ).not.toBeInTheDocument();
  });
});
