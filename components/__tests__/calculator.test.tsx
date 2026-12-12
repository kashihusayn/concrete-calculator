// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Calculator } from "@/components/calculator/Calculator";

const setup = (props: Parameters<typeof Calculator>[0] = {}) => {
  const user = userEvent.setup();
  render(<Calculator {...props} />);
  return { user };
};

const field = (name: RegExp) => screen.getByRole("textbox", { name });
const calculateBtn = () => screen.getByRole("button", { name: /calculate/i });

describe("Calculator UI", () => {
  it("calculates a 10 × 10 ft × 4 in slab with 10% extra", async () => {
    const { user } = setup();
    await user.type(field(/^length/i), "10");
    await user.type(field(/^width/i), "10");
    await user.type(field(/^thickness/i), "4");
    await user.click(calculateBtn());

    expect(screen.getByText("1.36 cu yd")).toBeTruthy();
    const bagsTable = screen.getByRole("table", { name: /premix concrete bags/i });
    const row80 = within(bagsTable).getByRole("rowheader", { name: /^80 lb/ }).closest("tr")!;
    expect(within(row80).getByText("62")).toBeTruthy(); // with extra
    expect(within(row80).getByText("56")).toBeTruthy(); // no extra
    expect(screen.getByRole("status").textContent).toMatch(/1\.36 cubic yards/);
    // No cost unless a price is entered.
    expect(screen.queryByText(/ready-mix material cost/i)).toBeNull();
    // The result links to the dedicated project page.
    expect(screen.getByRole("link", { name: /worked examples for slabs/i }).getAttribute("href")).toBe(
      "/calculators/concrete-slab",
    );
  });

  it("shows field errors for empty, zero, negative and text values and focuses the first", async () => {
    const { user } = setup();
    await user.type(field(/^width/i), "0");
    await user.type(field(/^thickness/i), "abc");
    await user.click(calculateBtn());

    expect(screen.getByText(/enter the length/i)).toBeTruthy();
    expect(screen.getByText(/must be greater than zero/i)).toBeTruthy();
    expect(screen.getByText(/enter a number using digits/i)).toBeTruthy();
    expect(document.activeElement).toBe(field(/^length/i));
    expect(field(/^length/i).getAttribute("aria-invalid")).toBe("true");
    expect(screen.queryByText(/cu yd$/)).toBeNull();

    await user.clear(field(/^width/i));
    await user.type(field(/^width/i), "-5");
    expect(screen.getByText(/cannot be negative/i)).toBeTruthy();
  });

  it("warns about an implausible thickness but still calculates", async () => {
    const { user } = setup();
    await user.type(field(/^length/i), "10");
    await user.type(field(/^width/i), "10");
    await user.type(field(/^thickness/i), "480");
    await user.click(calculateBtn());
    expect(screen.getByText(/unusually thick/i)).toBeTruthy();
    expect(screen.getByRole("table", { name: /concrete volume/i })).toBeTruthy();
  });

  it("updates the result live after editing", async () => {
    const { user } = setup();
    await user.type(field(/^length/i), "10");
    await user.type(field(/^width/i), "10");
    await user.type(field(/^thickness/i), "4");
    await user.click(calculateBtn());
    expect(screen.getByText("1.36 cu yd")).toBeTruthy();
    await user.clear(field(/^extra for waste/i));
    await user.type(field(/^extra for waste/i), "0");
    expect(screen.getByText("1.23 cu yd")).toBeTruthy();
  });

  it("converts entered values when switching unit systems", async () => {
    const { user } = setup();
    await user.type(field(/^length/i), "10");
    await user.type(field(/^thickness/i), "4");
    await user.click(screen.getByRole("radio", { name: /metric/i }));
    expect((field(/^length/i) as HTMLInputElement).value).toBe("3.048");
    expect((field(/^thickness/i) as HTMLInputElement).value).toBe("10.16");
    expect(field(/^length/i).getAttribute("aria-describedby") ?? "").not.toContain("msg");
    expect(screen.getByRole("status").textContent).toMatch(/converted/i);

    await user.click(screen.getByRole("radio", { name: /us/i }));
    expect((field(/^length/i) as HTMLInputElement).value).toBe("10");
    expect((field(/^thickness/i) as HTMLInputElement).value).toBe("4");
  });

  it("shows a cost only when the user enters a price", async () => {
    const { user } = setup();
    await user.type(field(/^length/i), "27");
    await user.type(field(/^width/i), "1");
    await user.type(field(/^thickness/i), "12");
    await user.clear(field(/^extra for waste/i));
    await user.click(screen.getByText(/add your prices/i));
    await user.type(field(/ready-mix price per cubic yard/i), "150");
    await user.type(field(/price per bag/i), "6");
    await user.click(calculateBtn());
    expect(screen.getByText("$150.00")).toBeTruthy(); // 1 cu yd × $150
    expect(screen.getByText("$270.00")).toBeTruthy(); // 45 × 80 lb bags × $6
  });

  it("reset clears entries and the result", async () => {
    const { user } = setup();
    await user.type(field(/^length/i), "10");
    await user.type(field(/^width/i), "10");
    await user.type(field(/^thickness/i), "4");
    await user.click(calculateBtn());
    await user.click(screen.getByRole("button", { name: /reset/i }));
    expect((field(/^length/i) as HTMLInputElement).value).toBe("");
    expect(screen.queryByText("1.36 cu yd")).toBeNull();
    expect((field(/^extra for waste/i) as HTMLInputElement).value).toBe("10");
  });

  it("switches shapes and keeps each shape's values separate", async () => {
    const { user } = setup();
    await user.type(field(/^width/i), "10"); // slab width is in feet
    await user.click(screen.getByRole("radio", { name: /footing/i }));
    expect((field(/^width/i) as HTMLInputElement).value).toBe(""); // footing width is in inches
    await user.click(screen.getByRole("radio", { name: /^slab/i }));
    expect((field(/^width/i) as HTMLInputElement).value).toBe("10");
  });

  it("calculates steps with a platform", async () => {
    const { user } = setup({ initialShape: "steps", lockShape: true, currentSlug: "concrete-steps" });
    expect(screen.queryByRole("radio", { name: /footing/i })).toBeNull();
    await user.type(field(/number of steps/i), "3");
    await user.type(field(/rise per step/i), "7");
    await user.type(field(/run/i), "11");
    await user.type(field(/^width/i), "4");
    await user.type(field(/top platform depth/i), "36");
    await user.clear(field(/^extra for waste/i));
    await user.type(field(/^extra for waste/i), "0");
    await user.click(calculateBtn());
    expect(screen.getByText("1.25 cu yd")).toBeTruthy();
    // On its own page, the result does not link to itself.
    expect(screen.queryByRole("link", { name: /worked examples/i })).toBeNull();
  });

  it("labels every input with its unit for screen readers", () => {
    setup();
    expect(field(/^length in feet/i)).toBeTruthy();
    expect(field(/^thickness in inches/i)).toBeTruthy();
  });

  it("does not write calculator data to browser storage", async () => {
    const { user } = setup();
    await user.type(field(/^length/i), "10");
    await user.type(field(/^width/i), "10");
    await user.type(field(/^thickness/i), "4");
    await user.click(calculateBtn());
    expect(window.localStorage.length).toBe(0);
    expect(window.sessionStorage.length).toBe(0);
    expect(document.cookie).toBe("");
  });
});
