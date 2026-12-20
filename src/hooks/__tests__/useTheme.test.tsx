import { act, renderHook } from "@testing-library/react";
import { useTheme } from "@/hooks/useTheme";
import { THEME_STORAGE_KEY } from "@/lib/theme";

describe("useTheme", () => {
  beforeEach(() => {
    document.documentElement.dataset.theme = "dark";
    localStorage.clear();
  });

  it("lit le thème depuis l'attribut data-theme", () => {
    document.documentElement.dataset.theme = "light";
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe("light");
  });

  it("bascule le thème, met à jour <html> et le mémorise", async () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe("dark");

    await act(async () => result.current.toggleTheme());

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(result.current.theme).toBe("light");
  });

  it("synchronise toutes les instances", async () => {
    const first = renderHook(() => useTheme());
    const second = renderHook(() => useTheme());

    await act(async () => first.result.current.toggleTheme());

    expect(second.result.current.theme).toBe("light");
  });
});
