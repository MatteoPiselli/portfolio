import type { ComponentProps } from "react";

/** Lien vers un autre site, ouvert dans un nouvel onglet sans accès à `window.opener`. */
export default function ExternalLink(props: Omit<ComponentProps<"a">, "target" | "rel">) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}
