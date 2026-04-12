import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

test("shows the Hangman title", () => {
  render(<App />);
  expect(screen.getByText("Hangman")).toBeInTheDocument();
});