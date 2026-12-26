"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { FiCheckCircle } from "react-icons/fi";
import {
  emptyContactForm,
  hasErrors,
  isContactFieldValid,
  noContactErrors,
  validateContactForm,
  type ContactErrors,
  type ContactField,
  type ContactForm,
} from "@/lib/validation";
import Section from "@/components/ui/Section";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const FORMSPREE_FORM_ID = process.env.NEXT_PUBLIC_FORM_ID ?? "";

const fieldClassName =
  "w-full rounded-lg border border-field bg-card px-3.5 py-2.5 text-[15px] text-main transition-colors placeholder:text-placeholder hover:border-field-hover focus:border-accent focus-visible:outline-none focus:ring-2 focus:ring-accent/25 aria-invalid:border-danger";

const fields: { name: ContactField; type: "text" | "email" | "textarea" }[] = [
  { name: "name", type: "text" },
  { name: "email", type: "email" },
  { name: "message", type: "textarea" },
];

export default function Contact({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).contact;
  const [state, submitToFormspree] = useForm(FORMSPREE_FORM_ID);
  const [form, setForm] = useState<ContactForm>(emptyContactForm);
  const [errors, setErrors] = useState<ContactErrors>(noContactErrors);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name as ContactField;
    const { value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: !isContactFieldValid(name, value) }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm(form);
    setErrors(nextErrors);
    if (!hasErrors(nextErrors)) submitToFormspree(event);
  };

  return (
    <Section
      id="contact"
      title={t.title}
      subtitle={t.subtitle}
    >
      {state.succeeded ? (
        <div
          role="status"
          className="flex max-w-xl animate-fade-in gap-4 rounded-2xl border border-line bg-card p-6"
        >
          <FiCheckCircle aria-hidden size={20} className="mt-0.5 shrink-0 text-success" />
          <div>
            <h3 className="font-medium">{t.successTitle}</h3>
            <p className="mt-1 text-[15px] text-secondary">{t.successText}</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="grid max-w-xl gap-5 sm:grid-cols-2">
          {fields.map(({ name, type }) => {
            const { label, placeholder, error } = t.fields[name];
            const errorId = `${name}-error`;
            const inputProps = {
              id: name,
              name,
              required: true,
              value: form[name],
              onChange: handleChange,
              placeholder,
              className: fieldClassName,
              "aria-invalid": errors[name],
              "aria-describedby": errors[name] ? errorId : undefined,
            };

            return (
              <div key={name} className={type === "textarea" ? "sm:col-span-2" : undefined}>
                <label htmlFor={name} className="mb-2 block text-sm font-medium">
                  {label}
                </label>
                {type === "textarea" ? (
                  <textarea rows={6} {...inputProps} className={`${fieldClassName} resize-y`} />
                ) : (
                  <input type={type} {...inputProps} />
                )}
                {errors[name] && (
                  <p id={errorId} className="mt-1.5 text-sm text-danger">
                    {error}
                  </p>
                )}
                <ValidationError prefix={label} field={name} errors={state.errors} />
              </div>
            );
          })}

          <div className="sm:col-span-2">
            <button type="submit" disabled={state.submitting} className="btn-primary">
              {state.submitting ? t.submitting : t.submit}
            </button>
          </div>
        </form>
      )}
    </Section>
  );
}
