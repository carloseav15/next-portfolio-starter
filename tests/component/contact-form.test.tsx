import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ContactForm } from "@/components/ui/ContactForm";
import { profileIdentity } from "@/lib/data/identity";

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
it("offers a direct email draft when Web3Forms is unavailable", () => {
  vi.stubEnv("NEXT_PUBLIC_WEB3FORMS_KEY", "");
  render(<ContactForm />);
  expect(screen.getByRole("link", { name: "Open email draft" }).getAttribute("href")).toContain(
    "mailto:" + profileIdentity.email + "?",
  );
  expect(screen.getByText(profileIdentity.email)).toBeVisible();
  expect(screen.queryByRole("button", { name: "Send Message" })).toBeNull();
});
it.each([true, false])("requires confirmation from the configured provider (success=%s)", async (success) => {
  vi.stubEnv("NEXT_PUBLIC_WEB3FORMS_KEY", "test-only");
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success }) }));
  render(<ContactForm />);
  fireEvent.change(screen.getByLabelText("Your Email Address"), { target: { value: "test@example.com" } });
  fireEvent.change(screen.getByLabelText("Message / Role Context"), { target: { value: "Test" } });
  fireEvent.click(screen.getByRole("button", { name: "Send Message" }));
  expect(await screen.findByText(success ? /Message sent successfully/ : /Something went wrong/)).toBeVisible();
});
