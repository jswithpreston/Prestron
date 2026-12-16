import Reveal from "@/components/Reveal";

const PRINCIPLES = [
  "Build what’s real.",
  "Own it, don’t rent it.",
  "Let the product speak.",
];

/** Operating principles on the site's one dark surface. */
export default function Principles() {
  return (
    <section className="dark-band" aria-labelledby="principles-label">
      <div className="wrap">
        <div className="grid12" style={{ marginBottom: "clamp(48px, 6vw, 96px)" }}>
          <p id="principles-label" className="mono col-label">
            Operating principles
          </p>
        </div>
        <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {PRINCIPLES.map((p, i) => (
            <li key={p} className="grid12 principle">
              <span className="mono principle__num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Reveal
                as="p"
                lines={[p]}
                className="principle__text"
                inView
                delay={i * 0.08}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
