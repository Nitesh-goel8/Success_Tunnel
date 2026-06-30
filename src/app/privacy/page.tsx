import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Success Tunnel's privacy policy — how we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container-custom max-w-3xl">
        <h1 className="font-heading text-4xl font-bold text-primary mb-8">Privacy Policy</h1>
        <div className="prose prose-lg max-w-none text-text-muted space-y-6">
          <p>Last updated: June 30, 2026</p>

          <h2 className="font-heading text-2xl font-semibold text-primary">1. Introduction</h2>
          <p>
            {siteConfig.name} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
          </p>

          <h2 className="font-heading text-2xl font-semibold text-primary">2. Information We Collect</h2>
          <p>We may collect the following types of information:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Personal Information:</strong> Name, email address, phone number, and other contact details you provide through our forms.</li>
            <li><strong>Usage Data:</strong> Browser type, IP address, pages visited, and time spent on our website.</li>
            <li><strong>Communication Data:</strong> Records of your enquiries, consultation bookings, and correspondence with us.</li>
          </ul>

          <h2 className="font-heading text-2xl font-semibold text-primary">3. How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>To respond to your enquiries and provide advisory services</li>
            <li>To schedule and manage consultation appointments</li>
            <li>To send relevant updates, newsletters, and marketing communications (with your consent)</li>
            <li>To improve our website and services</li>
            <li>To comply with legal obligations</li>
          </ul>

          <h2 className="font-heading text-2xl font-semibold text-primary">4. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your personal information, including encryption, secure servers, and access controls. However, no method of transmission over the Internet is 100% secure.
          </p>

          <h2 className="font-heading text-2xl font-semibold text-primary">5. Data Sharing</h2>
          <p>
            We do not sell your personal information. We may share data with trusted service providers (email services, hosting providers) who assist in operating our business, subject to confidentiality agreements.
          </p>

          <h2 className="font-heading text-2xl font-semibold text-primary">6. Your Rights</h2>
          <p>You have the right to access, correct, delete, or restrict the processing of your personal data. To exercise these rights, contact us at {siteConfig.email}.</p>

          <h2 className="font-heading text-2xl font-semibold text-primary">7. Contact Us</h2>
          <p>
            For questions about this Privacy Policy, contact us at {siteConfig.email} or {siteConfig.phone}.
          </p>
        </div>
      </div>
    </div>
  );
}
