import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Contact from "@/components/sections/Contact";

const mockSubmit = jest.fn();
const mockState = { submitting: false, succeeded: false, errors: null };

jest.mock("@formspree/react", () => ({
  useForm: () => [mockState, mockSubmit],
  ValidationError: () => null,
}));

describe("Contact", () => {
  beforeEach(() => {
    mockSubmit.mockClear();
    mockState.succeeded = false;
  });

  it("affiche les erreurs et n'envoie rien si le formulaire est invalide", async () => {
    const user = userEvent.setup();
    render(<Contact locale="fr" />);

    await user.click(screen.getByRole("button", { name: "Envoyer" }));

    expect(screen.getByText(/le nom doit contenir/i)).toBeInTheDocument();
    expect(screen.getByText("Email invalide.")).toBeInTheDocument();
    expect(screen.getByText(/message requis/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  it("valide les champs pendant la saisie", async () => {
    const user = userEvent.setup();
    render(<Contact locale="fr" />);

    await user.type(screen.getByLabelText("Email"), "pas-un-email");
    expect(screen.getByText("Email invalide.")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Email"), ".fr@x.com");
    expect(screen.queryByText("Email invalide.")).not.toBeInTheDocument();
  });

  it("envoie le formulaire à Formspree quand tout est valide", async () => {
    const user = userEvent.setup();
    render(<Contact locale="fr" />);

    await user.type(screen.getByLabelText("Nom"), "Matteo");
    await user.type(screen.getByLabelText("Email"), "contact@exemple.fr");
    await user.type(screen.getByLabelText("Message"), "Bonjour !");
    await user.click(screen.getByRole("button", { name: "Envoyer" }));

    expect(mockSubmit).toHaveBeenCalledTimes(1);
  });

  it("affiche le message de remerciement après l'envoi", () => {
    mockState.succeeded = true;
    render(<Contact locale="fr" />);
    expect(screen.getByRole("status")).toHaveTextContent("Merci pour votre message");
  });

  it("affiche les libellés et les erreurs en anglais", async () => {
    const user = userEvent.setup();
    render(<Contact locale="en" />);

    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(screen.getByLabelText("Name")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText(/name can only contain/i)).toBeInTheDocument();
    expect(screen.getByText("Invalid email.")).toBeInTheDocument();
    expect(screen.getByText(/message required/i)).toBeInTheDocument();
    expect(mockSubmit).not.toHaveBeenCalled();
  });
});
