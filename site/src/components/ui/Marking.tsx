type Props = { term: string; meaning?: string; className?: string };

/** Indicação de expressão, como numa partitura: o termo italiano e o que ele pede. */
export function Marking({ term, meaning, className = "" }: Props) {
  return (
    <p className={`marking ${className}`}>
      <span lang="it">{term}</span>
      {meaning ? <small>{meaning}</small> : null}
    </p>
  );
}
