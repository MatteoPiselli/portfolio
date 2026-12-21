import { socialLinks } from "@/data/site";
import ExternalLink from "@/components/ui/ExternalLink";

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-1">
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <ExternalLink
          key={label}
          href={href}
          aria-label={label}
          title={label}
          className="icon-button"
        >
          <Icon aria-hidden size={18} strokeWidth={1.75} />
        </ExternalLink>
      ))}
    </div>
  );
}
