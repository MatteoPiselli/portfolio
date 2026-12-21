/** Liste à tirets cadratins, alignés sur une colonne. */
export default function DashList({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`space-y-1.5 text-[15px] text-secondary ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="text-muted">
            –
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
