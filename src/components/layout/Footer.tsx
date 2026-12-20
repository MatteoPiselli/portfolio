import { site } from "@/data/site";
import SocialLinks from "@/components/ui/SocialLinks";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-body py-8 text-main">
      <div className="container mx-auto mt-4 flex flex-col items-center justify-between px-4 md:flex-row">
        {/* Coordonnées */}
        <div className="mb-4 md:mb-0">
          <h2 className="text-xl font-semibold">{site.name}</h2>
          <p>{site.role}</p>
          <p>
            Email :{" "}
            <a href={`mailto:${site.email}`} className="text-link hover:underline">
              {site.email}
            </a>
          </p>
          <p>Téléphone : {site.phone}</p>
        </div>

        <SocialLinks className="flex space-x-6" />

        <p className="mt-4 text-center md:mt-0">
          © {new Date().getFullYear()} {site.name}.
        </p>
      </div>
    </footer>
  );
}
