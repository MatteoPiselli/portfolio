import {
  hasErrors,
  isContactFieldValid,
  MESSAGE_MAX_LENGTH,
  validateContactForm,
} from "@/lib/validation";

describe("isContactFieldValid", () => {
  it.each(["Matteo", "Jean-Pierre", "Élodie Dupont"])("accepte le nom %s", (name) => {
    expect(isContactFieldValid("name", name)).toBe(true);
  });

  it.each(["", "   ", "Matteo3", "<script>"])("refuse le nom %j", (name) => {
    expect(isContactFieldValid("name", name)).toBe(false);
  });

  it.each(["contact@exemple.fr", "jean.dupont+pro@mail.co.uk", "a_b%c@domaine.io"])(
    "accepte l'email %s",
    (email) => {
      expect(isContactFieldValid("email", email)).toBe(true);
    },
  );

  it.each(["", "sans-arobase.fr", "a@b", "a@b.c", "a b@c.fr"])("refuse l'email %j", (email) => {
    expect(isContactFieldValid("email", email)).toBe(false);
  });

  it("accepte un message jusqu'à la longueur maximale", () => {
    expect(isContactFieldValid("message", "a".repeat(MESSAGE_MAX_LENGTH))).toBe(true);
  });

  it("refuse un message vide, blanc ou trop long", () => {
    expect(isContactFieldValid("message", "")).toBe(false);
    expect(isContactFieldValid("message", " \n ")).toBe(false);
    expect(isContactFieldValid("message", "a".repeat(MESSAGE_MAX_LENGTH + 1))).toBe(false);
  });
});

describe("validateContactForm", () => {
  it("ne retourne aucune erreur pour un formulaire valide", () => {
    const errors = validateContactForm({
      name: "Matteo",
      email: "contact@exemple.fr",
      message: "Bonjour !",
    });
    expect(hasErrors(errors)).toBe(false);
  });

  it("signale chaque champ invalide", () => {
    const errors = validateContactForm({ name: "", email: "x", message: "" });
    expect(hasErrors(errors)).toBe(true);
    expect(errors.name).toBe(true);
    expect(errors.email).toBe(true);
    expect(errors.message).toBe(true);
  });
});
