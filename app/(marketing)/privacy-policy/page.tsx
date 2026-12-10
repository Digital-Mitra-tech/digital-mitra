import { PrivacyPolicyClient } from "@/components/pages/privacy-client";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy | Digital Mitra",
    description: "Learn how Digital Mitra collects, uses, and protects your personal information. We safeguard the privacy of all clients and website visitors.",
    alternates: { canonical: "https://digitalmitra.co/privacy-policy" },
};

export default function PrivacyPolicyPage() {
    return <PrivacyPolicyClient />;
}
