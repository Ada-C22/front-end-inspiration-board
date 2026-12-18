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
});
