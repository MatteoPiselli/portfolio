"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useForm, ValidationError } from "@formspree/react";
import {
  emptyContactForm,
  hasErrors,
  validateContactField,
  validateContactForm,
  type ContactErrors,
  type ContactField,
  type ContactForm,
} from "@/lib/validation";

const FORMSPREE_FORM_ID = process.env.NEXT_PUBLIC_FORM_ID ?? "";

const fieldClassName =
  "w-full rounded-lg border border-input-border bg-input p-3 text-main placeholder:text-gray-400 focus:border-input-focus focus:ring-2 focus:ring-input-focus focus:outline-hidden";

const fields: {
  name: ContactField;
  label: string;
  type: "text" | "email" | "textarea";
  placeholder: string;
}[] = [
  { name: "name", label: "Nom", type: "text", placeholder: "Votre nom" },
  { name: "email", label: "Email", type: "email", placeholder: "votre@email.com" },
  { name: "message", label: "Message", type: "textarea", placeholder: "Votre message..." },
];

export default function Contact() {
  const [state, submitToFormspree] = useForm(FORMSPREE_FORM_ID);
  const [form, setForm] = useState<ContactForm>(emptyContactForm);
  const [errors, setErrors] = useState<ContactErrors>(emptyContactForm);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as ContactField;
    const { value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: validateContactField(name, value) }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm(form);
    setErrors(nextErrors);
    if (!hasErrors(nextErrors)) submitToFormspree(event);
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-screen w-full flex-col items-center bg-linear-to-t bg-fade px-6 py-20 text-main"
    >
      <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">On travaille ensemble ?</h2>
      <p className="mb-10 max-w-xl text-center text-lg">
        N&apos;hésitez pas à m&apos;écrire via ce formulaire !
      </p>

      {state.succeeded ? (
        <div
          role="status"
          className="z-10 animate-fade-in rounded-xl bg-success p-6 text-white text-center shadow-xl"
        >
          <h3 className="mb-2 text-2xl font-bold">Merci pour votre message !</h3>
          <p>Je vous répondrai dès que possible.</p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="z-10 w-full max-w-xl animate-fade-in space-y-6"
        >
          {fields.map(({ name, label, type, placeholder }) => {
            const errorId = `${name}-error`;
            const inputProps = {
              id: name,
              name,
              required: true,
              value: form[name],
              onChange: handleChange,
              placeholder,
              className: fieldClassName,
              "aria-invalid": Boolean(errors[name]),
              "aria-describedby": errors[name] ? errorId : undefined,
            };

            return (
              <div key={name}>
                <label htmlFor={name} className="mb-2 block text-sm font-medium">
                  {label}
                </label>
                {type === "textarea" ? (
                  <textarea rows={5} {...inputProps} />
                ) : (
                  <input type={type} {...inputProps} />
                )}
                {errors[name] && (
                  <p id={errorId} className="mt-1 text-sm text-danger">
                    {errors[name]}
                  </p>
                )}
                <ValidationError prefix={label} field={name} errors={state.errors} />
              </div>
            );
          })}

          <button
            type="submit"
            disabled={state.submitting}
            className="w-full rounded-xl bg-submit px-6 py-3 font-semibold text-main-inverse transition enabled:hover:bg-submit-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {state.submitting ? "Envoi en cours..." : "Envoyer"}
          </button>
        </form>
      )}
    </section>
  );
}
