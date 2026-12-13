import { Marking } from "./Marking";
import { Reveal } from "../motion/Reveal";

type Props = {
  id?: string;
  marking: string;
  meaning: string;
  title: React.ReactNode;
  className?: string;
  titleClassName?: string;
  level?: 1 | 2;
};

export function SectionHeading({ id, marking, meaning, title, className = "", titleClassName = "display-lg", level = 2 }: Props) {
  const Title = level === 1 ? "h1" : "h2";
  return (
    <Reveal className={className}>
      <Marking term={marking} meaning={meaning} className="mb-6" />
      <Title id={id} className={titleClassName}>
        {title}
      </Title>
    </Reveal>
  );
}
