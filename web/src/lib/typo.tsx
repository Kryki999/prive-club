/* Drobna typografia polska: jednoliterowe spójniki i przyimki (w, i, z, a, o, u) nie zostają na końcu wiersza. */
export const nbsp = (s: string) => s.replace(/(^|[\s(„])([aiouwzAIOUWZ]) /g, "$1$2 ");

/** Podtytuł z akcentem: pierwsze zdanie ciemniejsze i mocniejsze, reszta spokojna. */
export function Lead({ text, className = "lead" }: { text: string; className?: string }) {
  const [first, ...rest] = nbsp(text).split(/(?<=\.) /);
  if (!rest.length) return <p className={className}>{first}</p>;
  return (
    <p className={className}>
      <strong className="lead__k">{first}</strong> {rest.join(" ")}
    </p>
  );
}
