import Link from "next/link";
import { FadeIn } from "@/components/MotionWrapper";

interface ClosingProps {
  label?: string;
  text?: string;
  href?: string;
}

/** Quiet end-of-page invitation. One line, one link. */
export default function Closing({
  label = "Contact",
  text = "Bring a problem worth solving",
  href = "/contact",
}: ClosingProps) {
  return (
    <section className="closing" aria-label={label}>
      <div className="wrap">
        <hr className="rule" />
        <FadeIn className="grid12" direction="none">
          <p className="mono col-label t-muted" style={{ paddingTop: 24 }}>
            {label}
          </p>
          <div className="col-full" style={{ paddingTop: "clamp(40px, 5vw, 72px)" }}>
            <Link href={href} className="arrow-link closing__link">
              <span>{text}</span>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
