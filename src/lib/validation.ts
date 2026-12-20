export type ContactField = "name" | "email" | "message";
export type ContactForm = Record<ContactField, string>;
/** Message d'erreur par champ (chaîne vide si le champ est valide). */
export type ContactErrors = ContactForm;

export const MESSAGE_MAX_LENGTH = 500;

// Lettres (accents compris), espaces et tirets
const NAME_REGEX = /^[a-zA-ZÀ-ÿ\s-]+$/;
// partie locale (lettres, chiffres, . _ % + -) @ domaine . extension de 2 lettres ou plus
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const emptyContactForm: ContactForm = { name: "", email: "", message: "" };

const validators: Record<ContactField, (value: string) => string> = {
  name: (value) =>
    NAME_REGEX.test(value.trim())
      ? ""
      : "Le nom doit contenir uniquement des lettres, des espaces et des tirets.",
  email: (value) => (EMAIL_REGEX.test(value.trim()) ? "" : "Email invalide."),
  message: (value) =>
    value.trim().length > 0 && value.length <= MESSAGE_MAX_LENGTH
      ? ""
      : `Message requis (max ${MESSAGE_MAX_LENGTH} caractères)`,
};

/** Retourne le message d'erreur du champ, ou une chaîne vide s'il est valide. */
export function validateContactField(field: ContactField, value: string) {
  return validators[field](value);
}

export function validateContactForm(form: ContactForm): ContactErrors {
  const fields = Object.keys(validators) as ContactField[];
  return Object.fromEntries(
    fields.map((field) => [field, validateContactField(field, form[field])]),
  ) as ContactErrors;
}

export function hasErrors(errors: ContactErrors) {
  return Object.values(errors).some(Boolean);
}
