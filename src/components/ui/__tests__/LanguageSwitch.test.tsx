import { render, screen } from "@testing-library/react";
import LanguageSwitch from "@/components/ui/LanguageSwitch";

describe("LanguageSwitch", () => {
  it.each([
    ["fr", "en", "/en", /english/i],
    ["en", "fr", "/", /français/i],
  ] as const)("depuis la page %s, mène à la page %s", (locale, target, href, name) => {
    render(<LanguageSwitch locale={locale} />);
    const link = screen.getByRole("link", { name });
    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveAttribute("lang", target);
    expect(link).toHaveAttribute("hreflang", target);
  });
});
