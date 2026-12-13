// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { QuickEstimate } from "@/components/calculator/QuickEstimate";

const field = (name: RegExp) => screen.getByRole("textbox", { name });

describe("QuickEstimate", () => {
  it("matches the full calculator for a 10 × 10 ft × 4 in slab with 10% extra", async () => {
    const user = userEvent.setup();
    render(<QuickEstimate />);
    await user.type(field(/^length/i), "10");
    await user.type(field(/^width/i), "10");
    await user.type(field(/^thickness/i), "4");
    await user.click(screen.getByRole("button", { name: /calculate/i }));

    expect(screen.getByText("1.36")).toBeTruthy(); // cubic yards
    expect(screen.getByText("1.04")).toBeTruthy(); // cubic meters
    expect(screen.getByText("62")).toBeTruthy(); // 80 lb bags
    expect(screen.getByText("82")).toBeTruthy(); // 60 lb bags
    expect(screen.getByText("123")).toBeTruthy(); // 40 lb bags
  });

  it("uses each project type's own fields and shows errors instead of results", async () => {
    const user = userEvent.setup();
    render(<QuickEstimate />);
    await user.click(screen.getByRole("radio", { name: /footing/i }));
    expect(field(/^depth/i)).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /calculate/i }));
    expect(screen.getByText(/check the highlighted fields/i)).toBeTruthy();
    expect(screen.queryByText(/cubic yards$/i)).toBeNull();
  });

  it("converts entered values when switching to metric", async () => {
    const user = userEvent.setup();
    render(<QuickEstimate />);
    await user.type(field(/^length/i), "10");
    await user.click(screen.getByRole("radio", { name: /metric/i }));
    expect((field(/^length/i) as HTMLInputElement).value).toBe("3.048");
  });
});
