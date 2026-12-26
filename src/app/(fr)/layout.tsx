import type { ReactNode } from "react";
import { getMetadata } from "@/lib/metadata";
import RootDocument from "../RootDocument";

export const metadata = getMetadata("fr");

export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="fr">{children}</RootDocument>;
}
