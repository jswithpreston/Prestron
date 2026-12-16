import Link from "next/link";
import type { Metadata } from "next";
import { FadeIn } from "@/components/MotionWrapper";
import Reveal from "@/components/Reveal";
import HeroMark from "@/components/HeroMark";
import SectionHead from "@/components/SectionHead";
import Principles from "@/components/Principles";
import Closing from "@/components/Closing";

export const metadata: Metadata = {
  title: "Prestron — Technology Product House, Kampala",
  description:
    "A technology product house built from Uganda — building and owning its own products, and partnering selectively to build custom systems where it can bring exceptional value.",
  alternates: {
    canonical: "/",
  },
};

const WAYS = [
  {
    title: "Owned products",
    text: "Prestron builds technology products it owns outright. Each carries its own name, serves its own market, and stands on its own. A product gets built because the problem behind it is real, not because a technology made it possible.",
  },
  {
    title: "Custom systems",
    text: "Prestron partners selectively with organizations that have meaningful problems and the standards to match. Engagements are chosen for fit, not availability, and run on the same principles as everything Prestron builds for itself.",
  },
];

export default function Home() {
  return (
    <>
      <section className="opening opening--home" aria-label="Introduction">
        <HeroMark />
        <div className="wrap">
          <FadeIn delay={0.1} direction="none">
            <p className="mono opening__label">Prestron — Technology product house</p>
          </FadeIn>
          <Reveal lines={["Built to", "matter."]} className="t-display" delay={0.15} />
          <FadeIn delay={0.7} direction="none" className="grid12 opening__foot">
            <p className="col-lede opening__lede">
              Prestron builds technology that solves real problems and owns what it
              builds.
            </p>
            <div className="col-aside mono opening__spec">
              <span>Kampala, Uganda</span>
              <span>00°20′N 32°35′E</span>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section" aria-label="The company">
        <div className="wrap">
          <SectionHead index="01" label="The company">
            <p className="t-statement">
              A technology product house built from Uganda. Not a general agency or an
              outsourcing shop.
            </p>
            <p className="t-body" style={{ marginTop: "clamp(24px, 3vw, 40px)" }}>
              Prestron builds and owns its own products, and partners selectively to build
              custom systems where it can bring exceptional value. Every product starts
              with a problem worth solving, never with the technology.
            </p>
          </SectionHead>
        </div>
      </section>

      <section className="section" aria-label="Two ways Prestron works">
        <div className="wrap">
          <SectionHead index="02" label="How it works">
            <p className="t-statement">Two ways Prestron works.</p>
          </SectionHead>
          <div style={{ marginTop: "clamp(48px, 6vw, 96px)" }}>
            {WAYS.map((w, i) => (
              <FadeIn key={w.title} direction="none" delay={i * 0.08}>
                <div className="grid12 index-row">
                  <span className="mono index-row__num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="t-heading index-row__title">{w.title}</h3>
                  <p className="t-body index-row__text">{w.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="grid12" style={{ marginTop: "var(--spacing-2xl)" }}>
            <div className="col-body">
              <Link href="/what-we-build" className="arrow-link">
                <span className="link">What Prestron builds</span>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Principles />

      <section className="section" aria-label="Built from Africa">
        <div className="wrap">
          <SectionHead index="03" label="Where it starts">
            <p className="t-statement">Built from Africa, not just for it.</p>
            <p className="t-body" style={{ marginTop: "clamp(24px, 3vw, 40px)" }}>
              Prestron starts in Uganda. Uganda is the starting point, not the limit. The
              ambition is technology that can stand in any market, beginning with the one
              closest to home.
            </p>
            <p style={{ marginTop: "var(--spacing-xl)" }}>
              <Link href="/approach" className="arrow-link">
                <span className="link">The approach</span>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </p>
          </SectionHead>
        </div>
      </section>

      <Closing />
    </>
  );
}
