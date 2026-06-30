import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Success Tunnel's terms of service — the terms and conditions governing use of our website and advisory services.",
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container-custom max-w-3xl">
        <h1 className="font-heading text-4xl font-bold text-primary mb-8">Terms of Service</h1>
        <div className="prose prose-lg max-w-none text-text-muted space-y-6">
          <p>Last updated: June 30, 2026</p>

          <h2 className="font-heading text-2xl font-semibold text-primary">1. Acceptance of Terms</h2>
          <p>
            By accessing and using the {siteConfig.name} website and services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.
          </p>

          <h2 className="font-heading text-2xl font-semibold text-primary">2. Services</h2>
          <p>
            {siteConfig.name} provides consultancy services in business, financial, education, investment, and real estate advisory. All advisory services are subject to separate engagement agreements that detail scope, fees, and deliverables.
          </p>

          <h2 className="font-heading text-2xl font-semibold text-primary">3. Disclaimer</h2>
          <p>
            The information on this website is for general informational purposes only and does not constitute professional advice. Specific advisory recommendations are provided only through formal engagement agreements. Past performance does not guarantee future results.
          </p>

          <h2 className="font-heading text-2xl font-semibold text-primary">4. Intellectual Property</h2>
          <p>
            All content on this website, including text, graphics, logos, and software, is the property of {siteConfig.name} and is protected by applicable intellectual property laws.
          </p>

          <h2 className="font-heading text-2xl font-semibold text-primary">5. Limitation of Liability</h2>
          <p>
            {siteConfig.name} shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our website or services. Our total liability is limited to the fees paid for the specific service in question.
          </p>

          <h2 className="font-heading text-2xl font-semibold text-primary">6. Governing Law</h2>
          <p>
            These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Gurugram, Haryana.
          </p>

          <h2 className="font-heading text-2xl font-semibold text-primary">7. Contact</h2>
          <p>
            For questions about these terms, contact us at {siteConfig.email}.
          </p>
        </div>
      </div>
    </div>
  );
}
