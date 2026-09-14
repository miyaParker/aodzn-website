import type { Metadata } from 'next';
import LegalPageView, { LegalSection } from '../../components/views/LegalPageView';
import { getHomePage, getSiteSettings } from '../../sanity/lib/fetch';

export const metadata: Metadata = {
  title: 'Terms of Use — AODZN',
};

const EFFECTIVE_DATE = 'September 14, 2026';

const CONTACT_EMAIL = 'hello@aodzn.com';

export default async function Page() {
  const [siteSettings, homePage] = await Promise.all([getSiteSettings(), getHomePage()]);

  const sections: LegalSection[] = [
    {
      heading: 'Use of This Site',
      paragraphs: [
        'This website is provided to showcase our work and allow visitors to get in touch about potential projects. You agree to use this site only for lawful purposes and not to misuse any contact or application form — for example, by submitting false information or attempting to disrupt the site.',
      ],
    },
    {
      heading: 'Intellectual Property',
      paragraphs: [
        'All content on this site — including text, images, case studies, and design work — belongs to us or is used with permission, and is protected by copyright and other intellectual property laws. You may not reproduce, distribute, or otherwise use this content without our prior written consent, other than for your own personal, non-commercial reference.',
      ],
    },
    {
      heading: 'Submitting Information',
      paragraphs: [
        'When you submit information through the contact form, mentorship application, or a similar form, you confirm that the information you provide is accurate and that you have the right to share it with us. See our Privacy Policy for details on how that information is used.',
      ],
    },
    {
      heading: 'No Guarantee of Response',
      paragraphs: [
        'Submitting a form does not guarantee a response, project acceptance, or the start of any working relationship. Any engagement is only formed once agreed separately, in writing.',
      ],
    },
    {
      heading: 'Disclaimer',
      paragraphs: [
        'This site and its content are provided "as is," without warranties of any kind. We make reasonable efforts to keep information on this site accurate and up to date, but we do not guarantee that it is free of errors or omissions.',
      ],
    },
    {
      heading: 'Limitation of Liability',
      paragraphs: [
        'To the extent permitted by law, we are not liable for any damages arising from your use of this site or reliance on its content.',
      ],
    },
    {
      heading: 'Changes to These Terms',
      paragraphs: [
        'We may update these Terms of Use from time to time. Any changes will be posted on this page with a revised effective date.',
      ],
    },
  ];

  return (
    <LegalPageView
      siteSettings={siteSettings}
      footerCta={homePage.footerCta}
      contactModalContent={homePage.contactModal}
      title="Terms of Use"
      effectiveDate={EFFECTIVE_DATE}
      intro="These Terms of Use govern your access to and use of this website. By using this site, you agree to these terms."
      sections={sections}
      contactIntro="If you have any questions about these Terms of Use,"
      contactEmail={CONTACT_EMAIL}
    />
  );
}
