import { site } from "@/data/site";
import SocialLinks from "@/components/ui/SocialLinks";
import type { Locale } from "@/i18n/config";

export default function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-line py-10 text-sm text-secondary">
      <div className="shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-medium text-main">{site.name}</p>
          <p>{site.role[locale]}</p>
        </div>

        <div className="flex flex-col gap-1 md:items-end">
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-main">
            {site.email}
          </a>
          <a
            href={`tel:${site.phone.replaceAll(" ", "")}`}
            className="font-mono text-[13px] tabular-nums transition-colors hover:text-main"
          >
            {site.phone}
          </a>
        </div>
      </div>

      <div className="shell mt-8 flex items-center justify-between">
        <p className="font-mono text-xs text-secondary tabular-nums">
          © {new Date().getFullYear()} {site.name}
        </p>
        <div className="-mr-2">
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
