import type { Metadata } from "next";
import { FadeIn } from "@/components/MotionWrapper";
import Opening from "@/components/Opening";
import SectionHead from "@/components/SectionHead";
import Closing from "@/components/Closing";

export const metadata: Metadata = {
  title: "What We Build",
  description:
    "The products Prestron owns, and the custom systems it builds for selective partners.",
  alternates: {
    canonical: "/what-we-build",
  },
};

const QUESTIONS = [
  "Does it solve a real, specific problem?",
  "Is the problem painful enough that people already pay to solve it, one way or another?",
  "Can technology solve it meaningfully better?",
  "Can it sustain itself as a business?",
  "Can it scale beyond its first customers?",
  "Does building it result in something Prestron owns outright?",
];

export default function WhatWeBuild() {
  return (
    <>
      <Opening
        label="What we build"
        title={["Products it owns.", "Systems it chooses."]}
        lede="The products Prestron owns, and the custom systems it builds for selective partners."
      />

      <section className="section" aria-label="Products">
        <div className="wrap">
          <SectionHead index="01" label="Products">
            <p className="t-statement">
              Each product carries its own name, serves its own market, and stands on its
              own.
            </p>
            <p className="t-body" style={{ marginTop: "clamp(24px, 3vw, 40px)" }}>
              Separate from Prestron at the surface, connected to it in ownership and
              standard. Before Prestron builds a product, it has to hold up against six
              questions.
            </p>
          </SectionHead>

          <ol
            style={{
              listStyle: "none",
              margin: "clamp(48px, 6vw, 96px) 0 0",
              padding: 0,
            }}
          >
            {QUESTIONS.map((q, i) => (
              <FadeIn key={q} direction="none" delay={i * 0.05}>
                <li className="grid12 index-row">
                  <span className="mono index-row__num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="t-heading index-row__wide" style={{ maxWidth: "28em" }}>
                    {q}
                  </p>
                </li>
              </FadeIn>
            ))}
          </ol>

          <div className="grid12" style={{ marginTop: "var(--spacing-2xl)" }}>
            <p className="t-body col-body">
              If the answer is consistently no, it doesn&apos;t get built, regardless of
              whether it&apos;s technically interesting.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Custom systems">
        <div className="wrap">
          <SectionHead index="02" label="Custom systems">
            <p className="t-statement">Chosen for fit, not availability.</p>
            <p className="t-body" style={{ marginTop: "clamp(24px, 3vw, 40px)" }}>
              Prestron partners selectively with organizations and institutions that have
              meaningful problems and the standards to match. This is not general
              development work.
            </p>
            <p className="t-body">
              A custom engagement typically starts where an organization is already
              running real operations, and the software is expected to hold up under that
              weight. Not a prototype. A system.
            </p>
          </SectionHead>
        </div>
      </section>

      <Closing text="Have a problem worth solving" />
    </>
  );
}
