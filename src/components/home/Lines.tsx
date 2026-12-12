/**
 * A block of words set line by line, as the board sets them (each line its own box, so headings can come up line by line).
 * The lines are joined by spaces, so the text reads as one sentence; the phone layout lets the block wrap freely.
 */
export default function Lines({
  as: Tag = "div",
  lines,
  className,
  lineClass,
  layer,
}: {
  as?: "div" | "p" | "h1" | "h2" | "h3" | "span";
  lines: readonly string[];
  className?: string;
  lineClass?: string;
  layer?: string;
}) {
  return (
    <Tag className={`lines ${className ?? ""}`} data-layer={layer}>
      {lines.map((line, i) => (
        <span key={i} className={`ln ${lineClass ?? ""}`}>
          {line}
          {i < lines.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
