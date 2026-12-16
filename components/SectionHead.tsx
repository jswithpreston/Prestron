import { ReactNode } from "react";
import { FadeIn } from "@/components/MotionWrapper";

interface SectionHeadProps {
  index?: string;
  label: string;
  children?: ReactNode;
}

/** Hairline, mono label on the left, statement on the right. */
export default function SectionHead({ index, label, children }: SectionHeadProps) {
  return (
    <>
      <hr className="rule" />
      <FadeIn className="grid12" direction="none" duration={0.8}>
        <p className="mono col-label t-muted" style={{ paddingTop: 24 }}>
          {index ? `${index} — ` : ""}
          {label}
        </p>
        {children && (
          <div className="col-body" style={{ paddingTop: 24 }}>
            {children}
          </div>
        )}
      </FadeIn>
    </>
  );
}
