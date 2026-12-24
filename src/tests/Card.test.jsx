import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect } from "vitest";
import Card from "../components/Card.jsx";
import "@testing-library/jest-dom";

describe("Card component", () => {
  const card = {
    card_id: 10,
    message: "Visit Kyoto",
    image_url: "https://example.com/kyoto.jpg",
    likes_count: 2,
  };

  it("renders card message, likes count, and image", () => {
    render(
      <Card
        card_id={card.card_id}
        message={card.message}
        image_url={card.image_url}
        likes_count={card.likes_count}
        handleLike={vi.fn()}
        handleDeleteCard={vi.fn()}
      />,
    );

    expect(screen.getByText("Visit Kyoto")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();

    const img = screen.getByRole("img");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", card.image_url);
  });

  it("calls handleLike and handleDeleteCard with card_id on click", async () => {
    const user = userEvent.setup();
    const handleLike = vi.fn();
    const handleDeleteCard = vi.fn();

    render(
      <Card
        card_id={card.card_id}
        message={card.message}
        image_url={null}
        likes_count={card.likes_count}
        handleLike={handleLike}
        handleDeleteCard={handleDeleteCard}
      />,
    );

    expect(screen.queryByRole("img")).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /like visit kyoto\. 2 likes/i }),
    );
    expect(handleLike).toHaveBeenCalledTimes(1);
    expect(handleLike).toHaveBeenCalledWith(card.card_id);

    await user.click(
      screen.getByRole("button", { name: /delete visit kyoto/i }),
    );
    expect(handleDeleteCard).toHaveBeenCalledTimes(1);
    expect(handleDeleteCard).toHaveBeenCalledWith(card.card_id);
  });
});
