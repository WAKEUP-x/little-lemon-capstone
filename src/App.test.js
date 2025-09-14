import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./BookingForm";

test("renders booking form", () => {
  render(<BookingForm />);
  expect(screen.getByText(/Reserve a Table/i)).toBeInTheDocument();
});

test("shows error when submitting empty form", () => {
  render(<BookingForm />);
  fireEvent.click(screen.getByText(/Book Table/i));
  expect(screen.getByText(/Name is required/i)).toBeInTheDocument();
});

test("accepts input in name field", () => {
  render(<BookingForm />);
  const input = screen.getByLabelText(/Name/i);
  fireEvent.change(input, { target: { value: "John" } });
  expect(input.value).toBe("John");
});
