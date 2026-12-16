import type { Metadata } from "next";
import { FadeIn } from "@/components/MotionWrapper";
import Opening from "@/components/Opening";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Prestron's terms of service — the rules governing your use of our website.",
  alternates: {
    canonical: "/terms",
  },
};

export default function Terms() {
  return (
    <>
      <Opening label="Legal" title={["Terms."]} lede="Last updated: September 2026" />

      <section className="section">
        <div className="wrap">
          <hr className="rule" />
          <FadeIn direction="none" className="grid12">
            <div className="col-body prose-doc" style={{ paddingTop: 48 }}>
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing and using the Prestron website, you accept and agree to be
                bound by these terms. If you do not agree to these terms, please do not
                use our website.
              </p>

              <h2>2. Use of Website</h2>
              <p>
                You may use our website for lawful purposes only. You must not use our
                website in any way that causes, or may cause, damage to the website or
                impairment of its availability.
              </p>

              <h2>3. Intellectual Property</h2>
              <p>
                All content on this website, including text, graphics, logos, and
                software, is the property of Prestron and is protected by applicable
                intellectual property laws.
              </p>

              <h2>4. Limitation of Liability</h2>
              <p>
                Prestron shall not be liable for any indirect, incidental, special, or
                consequential damages arising out of or in connection with your use of our
                website.
              </p>

              <h2>5. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. Changes will be
                effective immediately upon posting to this page.
              </p>

              <h2>6. Contact</h2>
              <p>
                For questions about these terms, contact us at{" "}
                <a href="mailto:contact@prestron.com">contact@prestron.com</a>.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
