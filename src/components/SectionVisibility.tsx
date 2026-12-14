import type { ReactNode } from "react";
import { isSectionVisible } from "@/config/sectionVisibility";

type SectionVisibilityProps = {
  id: string;
  children: ReactNode;
};

export default function SectionVisibility({
  id,
  children,
}: SectionVisibilityProps) {
  return isSectionVisible(id) ? children : null;
}
