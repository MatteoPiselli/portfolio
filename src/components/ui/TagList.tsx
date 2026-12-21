interface TagListProps {
  items: readonly string[];
  /** Nom de la liste pour les lecteurs d'écran. */
  label?: string;
}

/** Technos écrites comme des tokens de code : la signature du site. */
export default function TagList({ items, label }: TagListProps) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  );
}
