import Image, { type ImageProps } from "next/image";
import type { ThemedImageSource } from "@/types";

type ThemedImageProps = Omit<ImageProps, "src"> & { src: ThemedImageSource };

/**
 * Affiche une image unique, ou une image par thème. Le choix se fait en CSS
 * (variante `dark:`) : aucune attente de JavaScript, donc pas de flash au chargement.
 */
export default function ThemedImage({ src, className = "", alt, ...props }: ThemedImageProps) {
  if (typeof src === "string") {
    return <Image src={src} alt={alt} className={className} {...props} />;
  }

  return (
    <>
      <Image src={src.light} alt={alt} className={`${className} dark:hidden`} {...props} />
      <Image src={src.dark} alt={alt} className={`${className} hidden dark:block`} {...props} />
    </>
  );
}
