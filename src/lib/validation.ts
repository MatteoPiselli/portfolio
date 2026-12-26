export type ContactField = "name" | "email" | "message";
export type ContactForm = Record<ContactField, string>;
/** Champs invalides. Les messages sont dans les dictionnaires (`src/i18n`). */
export type ContactErrors = Record<ContactField, boolean>;

export const MESSAGE_MAX_LENGTH = 500;

// Lettres (accents compris), espaces et tirets
const NAME_REGEX = /^[a-zA-ZÀ-ÿ\s-]+$/;
// partie locale (lettres, chiffres, . _ % + -) @ domaine . extension de 2 lettres ou plus
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const emptyContactForm: ContactForm = { name: "", email: "", message: "" };
export const noContactErrors: ContactErrors = { name: false, email: false, message: false };

const validators: Record<ContactField, (value: string) => boolean> = {
  name: (value) => NAME_REGEX.test(value.trim()),
  email: (value) => EMAIL_REGEX.test(value.trim()),
  message: (value) => value.trim().length > 0 && value.length <= MESSAGE_MAX_LENGTH,
};

export function isContactFieldValid(field: ContactField, value: string) {
  return validators[field](value);
}

export function validateContactForm(form: ContactForm): ContactErrors {
  const fields = Object.keys(validators) as ContactField[];
  return Object.fromEntries(
    fields.map((field) => [field, !isContactFieldValid(field, form[field])]),
  ) as ContactErrors;
}

export function hasErrors(errors: ContactErrors) {
  return Object.values(errors).some(Boolean);
}
