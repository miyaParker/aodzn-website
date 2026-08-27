import type { Metadata } from 'next';
import EventsListView from '../../../components/views/EventsListView';
import { FALLBACK_SPEAKING_EVENTS } from '../../../components/views/AboutView';
import { getHomePage, getSiteSettings, getSpeakingEvents } from '../../../sanity/lib/fetch';

export const metadata: Metadata = {
  title: 'Speaking & Events — AODZN',
};

export default async function Page() {
  const [siteSettings, homePage, speakingEvents] = await Promise.all([
    getSiteSettings(),
    getHomePage(),
    getSpeakingEvents(),
  ]);

  return (
    <EventsListView
      siteSettings={siteSettings}
      footerCta={homePage.footerCta}
      contactModalContent={homePage.contactModal}
      events={speakingEvents.length ? speakingEvents : FALLBACK_SPEAKING_EVENTS}
    />
  );
}
