import { socialLinks } from "@/data/site";
import ExternalLink from "@/components/ui/ExternalLink";

export default function SocialLinks({ className = "flex items-center space-x-4" }) {
  return (
    <div className={className}>
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <ExternalLink
          key={label}
          href={href}
          aria-label={label}
          title={label}
          className="text-2xl text-main transition-colors hover:text-hover"
        >
          <Icon aria-hidden />
        </ExternalLink>
      ))}
    </div>
  );
}
