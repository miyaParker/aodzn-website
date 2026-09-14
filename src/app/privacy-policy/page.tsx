import type { Metadata } from 'next';
import LegalPageView, { LegalSection } from '../../components/views/LegalPageView';
import { getHomePage, getSiteSettings } from '../../sanity/lib/fetch';

export const metadata: Metadata = {
  title: 'Privacy Policy — AODZN',
};

const EFFECTIVE_DATE = 'September 14, 2026';

const CONTACT_EMAIL = 'hello@aodzn.com';

export default async function Page() {
  const [siteSettings, homePage] = await Promise.all([getSiteSettings(), getHomePage()]);

  const sections: LegalSection[] = [
    {
      heading: 'Information We Collect',
      paragraphs: [
        'When you reach out through the contact form, the mentorship application, or a similar form on this site, we collect the information you choose to submit — typically your name, email address, and details about your project or inquiry (such as company name, project type, and your message). Some forms ask for optional extras like an address or a portfolio link.',
        'We do not use cookies or third-party analytics to track your activity on this site, and we do not collect any personal information beyond what you submit directly to us.',
      ],
    },
    {
      heading: 'How We Use Your Information',
      paragraphs: [
        'We use the information you provide solely to understand your project, respond to your inquiry, and communicate with you about a potential collaboration. We do not use your information for advertising, profiling, or any purpose unrelated to your request.',
      ],
    },
    {
      heading: 'How We Share Your Information',
      paragraphs: [
        'We do not sell, rent, or trade your personal information to any third party.',
        `Form submissions are delivered to us using Resend, an email delivery service, so that your message reaches our inbox. Resend processes this information only to transmit the email and does not use it for any other purpose. We do not share your information with any other third party except where required by law.`,
      ],
    },
    {
      heading: 'Data Retention',
      paragraphs: [
        'We retain the contents of your submission for as long as needed to respond to your inquiry and maintain a record of our correspondence, after which it may be deleted. You can ask us to delete your information at any time using the contact details below.',
      ],
    },
    {
      heading: 'Your Rights',
      paragraphs: [
        'You may ask us at any time what information we hold about you, request a copy of it, ask us to correct it, or ask us to delete it. To make a request, contact us using the details below.',
      ],
    },
    {
      heading: 'Changes to This Policy',
      paragraphs: [
        'We may update this policy from time to time. Any changes will be posted on this page with a revised effective date.',
      ],
    },
  ];

  return (
    <LegalPageView
      siteSettings={siteSettings}
      footerCta={homePage.footerCta}
      contactModalContent={homePage.contactModal}
      title="Privacy Policy"
      effectiveDate={EFFECTIVE_DATE}
      intro="This Privacy Policy explains what information we collect through this website, why we collect it, and how it's used. We collect only what's needed to understand your project and get back to you — nothing more."
      sections={sections}
      contactIntro="If you have any questions about this Privacy Policy or how your information is handled,"
      contactEmail={CONTACT_EMAIL}
    />
  );
}
