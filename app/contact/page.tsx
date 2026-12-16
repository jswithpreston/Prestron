import type { Metadata } from "next";
import { FadeIn } from "@/components/MotionWrapper";
import Opening from "@/components/Opening";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "For product inquiries, custom systems, or general questions, reach out directly.",
  alternates: {
    canonical: "/contact",
  },
};

export default function Contact() {
  return (
    <>
      <Opening
        label="Contact"
        title={["Start with", "the problem."]}
        lede="For product inquiries, custom systems, or general questions, reach out directly."
      />

      <section className="section" aria-label="Contact details and form">
        <div className="wrap">
          <hr className="rule" />
          <FadeIn
            className="grid12"
            direction="none"
            style={{ rowGap: "var(--spacing-3xl)" }}
          >
            <div className="col-label" style={{ paddingTop: 24 }}>
              <p className="mono t-muted" style={{ marginBottom: "var(--spacing-md)" }}>
                Write
              </p>
              <p>
                <a className="link" href="mailto:contact@prestron.com">
                  contact@prestron.com
                </a>
              </p>
              <p
                className="mono t-muted"
                style={{ margin: "var(--spacing-2xl) 0 var(--spacing-md)" }}
              >
                Based
              </p>
              <p>Kampala, Uganda</p>
            </div>
            <div className="col-body" style={{ paddingTop: 24 }}>
              <ContactForm />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
