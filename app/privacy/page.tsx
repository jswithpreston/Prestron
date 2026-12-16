import type { Metadata } from "next";
import { FadeIn } from "@/components/MotionWrapper";
import Opening from "@/components/Opening";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Prestron's privacy policy — how we collect, use, and protect your data.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function Privacy() {
  return (
    <>
      <Opening label="Legal" title={["Privacy."]} lede="Last updated: September 2026" />

      <section className="section">
        <div className="wrap">
          <hr className="rule" />
          <FadeIn direction="none" className="grid12">
            <div className="col-body prose-doc" style={{ paddingTop: 48 }}>
              <h2>1. Information We Collect</h2>
              <p>
                Prestron collects information you provide directly and information
                collected automatically through your use of our website.
              </p>
              <p>
                <strong>Information you provide:</strong> When you contact us through our
                form, we collect your name, email address, and message content.
              </p>
              <p>
                <strong>Information collected automatically:</strong> We use PostHog
                analytics to collect anonymous usage data including page views, browser
                type, device type, and referral source. This data is aggregated and does
                not personally identify you.
              </p>

              <h2>2. How We Use Your Information</h2>
              <p>
                We use the information we collect to operate and improve our website,
                respond to your inquiries, and understand how visitors interact with our
                content.
              </p>
              <p>
                We do not sell, trade, or rent your personal information to third parties.
              </p>

              <h2>3. Cookies</h2>
              <p>
                Our website uses essential cookies for functionality and analytics cookies
                (via PostHog) to understand usage patterns. You can control cookie
                settings through our cookie consent banner.
              </p>

              <h2>4. Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal
                information. However, no method of transmission over the Internet is 100%
                secure.
              </p>

              <h2>5. Your Rights</h2>
              <p>
                You have the right to access, correct, or delete your personal
                information. To exercise these rights, contact us at{" "}
                <a href="mailto:contact@prestron.com">contact@prestron.com</a>.
              </p>

              <h2>6. Changes to This Policy</h2>
              <p>
                We may update this privacy policy from time to time. Changes will be
                posted on this page with an updated revision date.
              </p>

              <h2>7. Contact</h2>
              <p>
                For questions about this policy, contact us at{" "}
                <a href="mailto:contact@prestron.com">contact@prestron.com</a>.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
