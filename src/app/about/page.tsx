import type { Metadata } from 'next';
import AboutView from '../../components/views/AboutView';
import { getAboutPage, getHomePage, getSiteSettings, getSpeakingEvents } from '../../sanity/lib/fetch';

export const metadata: Metadata = {
  title: 'About — AODZN',
};

export default async function Page() {
  const [siteSettings, homePage, aboutPage, speakingEvents] = await Promise.all([
    getSiteSettings(),
    getHomePage(),
    getAboutPage(),
    getSpeakingEvents(),
  ]);

  return (
    <AboutView
      siteSettings={siteSettings}
      footerCta={homePage.footerCta}
      contactModalContent={homePage.contactModal}
      aboutPage={aboutPage}
      speakingEvents={speakingEvents}
    />
  );
}
