import type { ReactNode } from "react";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  description?: string;
  action?: ReactNode;
  titleId?: string;
};

export default function SectionHeading({
  kicker,
  title,
  description,
  action,
  titleId,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <div className="section-kicker">{kicker}</div>
        <h2 id={titleId}>{title}</h2>
      </div>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}
