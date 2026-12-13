// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { buildMailto, MailtoForm, validateContact } from "../MailtoForm";

const valid = { name: "Sam", email: "sam@example.com", subject: "Bag yield", message: "The 60 lb yield looks off." };

describe("contact form validation", () => {
  it("accepts a complete message", () => {
    expect(validateContact(valid)).toEqual({});
  });

  it("flags missing fields, a bad email and a too-short message", () => {
    const errors = validateContact({ name: " ", email: "not-an-email", subject: "", message: "hi" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name", "subject"]);
  });

  it("puts subject, message, name and reply address into the mailto link", () => {
    const href = buildMailto("owner@example.com", valid);
    expect(href.startsWith("mailto:owner@example.com?subject=Bag%20yield&body=")).toBe(true);
    const body = decodeURIComponent(href.split("body=")[1]);
    expect(body).toContain("The 60 lb yield looks off.");
    expect(body).toContain("Name: Sam");
    expect(body).toContain("Reply to: sam@example.com");
    expect(href).not.toContain("+");
  });

  it("shows errors, marks fields invalid and never claims the message was sent", () => {
    render(<MailtoForm email="owner@example.com" />);
    fireEvent.click(screen.getByRole("button", { name: /open in my email app/i }));
    expect(screen.getByText("Please enter your name.")).toBeTruthy();
    expect(screen.getByRole("textbox", { name: /name/i }).getAttribute("aria-invalid")).toBe("true");
    expect(document.activeElement).toBe(screen.getByRole("textbox", { name: /name/i }));
    expect(screen.queryByText(/message sent/i)).toBeNull();
  });
});
