import React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import BookingForm from "../components/BookingForm.jsx";

describe("BookingForm", () => {
  it("renders the booking form heading and submit button", () => {
    render(
      <BookingForm
        availableTimes={["17:00", "18:30"]}
        dispatch={vi.fn()}
        submitForm={vi.fn()}
      />
    );

    expect(screen.getByRole("heading", { name: /book your table/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /make your reservation/i })).toBeInTheDocument();
  });
});
