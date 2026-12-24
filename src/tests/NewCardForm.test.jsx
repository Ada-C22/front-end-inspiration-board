import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, expect, beforeEach } from "vitest";
import NewCardForm from "../components/NewCardForm.jsx";
import "@testing-library/jest-dom";

describe("NewCardForm component", () => {
  beforeEach(() => {
    globalThis.URL.createObjectURL = vi.fn(() => "blob:mock-preview-url");
    globalThis.URL.revokeObjectURL = vi.fn();
  });

  it("renders message input and submit button", () => {
    render(<NewCardForm onAddCardCallback={vi.fn()} />);

    expect(
      screen.getByPlaceholderText(/where would you love to travel/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /add card/i }),
    ).toBeInTheDocument();
  });

  it("submits card message and clears input", async () => {
    const user = userEvent.setup();
    const onAddCardCallback = vi.fn();

    render(<NewCardForm onAddCardCallback={onAddCardCallback} />);

    const messageInput = screen.getByPlaceholderText(
      /where would you love to travel/i,
    );
    const submitButton = screen.getByRole("button", { name: /add card/i });

    await user.type(messageInput, "Visit Kyoto");
    await user.click(submitButton);

    expect(onAddCardCallback).toHaveBeenCalledTimes(1);
    expect(onAddCardCallback).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "Visit Kyoto",
      }),
    );

    expect(messageInput).toHaveValue("");
  });

  it("does not submit when message is empty", async () => {
    const user = userEvent.setup();
    const onAddCardCallback = vi.fn();

    render(<NewCardForm onAddCardCallback={onAddCardCallback} />);

    const submitButton = screen.getByRole("button", { name: /add card/i });
    await user.click(submitButton);

    expect(onAddCardCallback).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent(
      /please enter a travel destination or message/i,
    );
  });

  it("shows an image preview when a file is uploaded and passes it on submit", async () => {
    const user = userEvent.setup();
    const onAddCardCallback = vi.fn();

    const { container } = render(
      <NewCardForm onAddCardCallback={onAddCardCallback} />,
    );

    const file = new File(["fake-image-content"], "kyoto.jpg", {
      type: "image/jpeg",
    });

    const fileInput = container.querySelector('input[type="file"]');
    await user.upload(fileInput, file);

    const previewImg = screen.getByRole("img");
    expect(previewImg).toBeInTheDocument();
    expect(previewImg).toHaveAttribute("src", "blob:mock-preview-url");

    const messageInput = screen.getByPlaceholderText(
      /where would you love to travel/i,
    );
    await user.type(messageInput, "Kyoto Temple");
    await user.click(screen.getByRole("button", { name: /add card/i }));

    expect(onAddCardCallback).toHaveBeenCalledTimes(1);
    expect(onAddCardCallback).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "Kyoto Temple",
        image: file,
      }),
    );

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("does not submit when message is longer than 40 characters", async () => {
    const user = userEvent.setup();
    const onAddCardCallback = vi.fn();

    render(<NewCardForm onAddCardCallback={onAddCardCallback} />);

    const messageInput = screen.getByPlaceholderText(
      /where would you love to travel/i,
    );
    await user.type(messageInput, "a".repeat(41));

    const submitButton = screen.getByRole("button", { name: /add card/i });
    await user.click(submitButton);

    expect(screen.getByRole("alert")).toHaveTextContent(
      /message has to be 40 characters or less/i,
    );
    expect(onAddCardCallback).not.toHaveBeenCalled();
  });
});
