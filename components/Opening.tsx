import { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import HeroMark from "@/components/HeroMark";
import { FadeIn } from "@/components/MotionWrapper";

interface OpeningProps {
  label: string;
  title: string[];
  lede?: ReactNode;
  aside?: ReactNode;
}

/** The top of every inner page: a small label, a large title, a short lede. */
export default function Opening({ label, title, lede, aside }: OpeningProps) {
  return (
    <section className="opening" aria-label={label}>
      <HeroMark />
      <div className="wrap">
        <p className="mono opening__label">{label}</p>
        <Reveal lines={title} className="t-title" delay={0.1} />
        {(lede || aside) && (
          <FadeIn delay={0.5} direction="none" className="grid12 opening__foot">
            {lede && <div className="col-lede opening__lede">{lede}</div>}
            {aside && <div className="col-aside">{aside}</div>}
          </FadeIn>
        )}
      </div>
    </section>
  );
}
