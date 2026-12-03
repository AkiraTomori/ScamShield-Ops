import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Toaster } from "../../src/components/Toaster";
import { vi } from "../../src/copy/vi";

// The pop-up notices (Toaster). The timing and the stacking belong to the library; what is ours is
// that its region is there from the first render and speaks Vietnamese.
describe("Toaster", () => {
  it("is mounted from the first render, as a named region", () => {
    const html = renderToStaticMarkup(<Toaster />);
    expect(html).toContain(`aria-label="${vi.toast.region}"`);
    expect(html).not.toMatch(/Notifications/);
  });
});
