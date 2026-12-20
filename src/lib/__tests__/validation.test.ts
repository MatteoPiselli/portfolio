import {
  hasErrors,
  MESSAGE_MAX_LENGTH,
  validateContactField,
  validateContactForm,
} from "@/lib/validation";

describe("validateContactField", () => {
  it.each(["Matteo", "Jean-Pierre", "Élodie Dupont"])("accepte le nom %s", (name) => {
    expect(validateContactField("name", name)).toBe("");
  });

  it.each(["", "   ", "Matteo3", "<script>"])("refuse le nom %j", (name) => {
    expect(validateContactField("name", name)).not.toBe("");
  });

  it.each(["contact@exemple.fr", "jean.dupont+pro@mail.co.uk", "a_b%c@domaine.io"])(
    "accepte l'email %s",
    (email) => {
      expect(validateContactField("email", email)).toBe("");
    },
  );

  it.each(["", "sans-arobase.fr", "a@b", "a@b.c", "a b@c.fr"])("refuse l'email %j", (email) => {
    expect(validateContactField("email", email)).not.toBe("");
  });

  it("accepte un message jusqu'à la longueur maximale", () => {
    expect(validateContactField("message", "a".repeat(MESSAGE_MAX_LENGTH))).toBe("");
  });

  it("refuse un message vide, blanc ou trop long", () => {
    expect(validateContactField("message", "")).not.toBe("");
    expect(validateContactField("message", " \n ")).not.toBe("");
    expect(validateContactField("message", "a".repeat(MESSAGE_MAX_LENGTH + 1))).not.toBe("");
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
    expect(errors.name).not.toBe("");
    expect(errors.email).not.toBe("");
    expect(errors.message).not.toBe("");
  });
});
