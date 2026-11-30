import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppUpdatePrompt } from "../src/components/AppUpdatePrompt";

describe("App update prompt", () => {
  afterEach(() => vi.restoreAllMocks());

  it("announces an update and lets the user postpone it", async () => {
    const user = userEvent.setup();
    render(<AppUpdatePrompt />);
    fireEvent(
      window,
      new CustomEvent("skillup:update-available", {
        detail: { registration: { waiting: {} } },
      }),
    );

    expect(
      screen.getByRole("status", { name: "Nova atualização do SkillUp" }),
    ).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Depois" }));
    expect(
      screen.queryByRole("status", { name: "Nova atualização do SkillUp" }),
    ).not.toBeInTheDocument();
  });

  it("asks the waiting worker to activate", async () => {
    const user = userEvent.setup(),
      postMessage = vi.fn(),
      addEventListener = vi.fn();
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: { addEventListener },
    });
    render(<AppUpdatePrompt />);
    fireEvent(
      window,
      new CustomEvent("skillup:update-available", {
        detail: { registration: { waiting: { postMessage } } },
      }),
    );
    await user.click(
      screen.getByRole("button", { name: "Atualizar agora" }),
    );

    expect(addEventListener).toHaveBeenCalledWith(
      "controllerchange",
      expect.any(Function),
      { once: true },
    );
    expect(postMessage).toHaveBeenCalledWith({ type: "SKIP_WAITING" });
    expect(
      screen.getByRole("button", { name: "Atualizando…" }),
    ).toBeDisabled();
  });
});
