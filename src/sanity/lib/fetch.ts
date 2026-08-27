import { client } from './client'
import {
  ABOUT_PAGE_QUERY,
  HOME_PAGE_QUERY,
  JOURNAL_ARTICLES_QUERY,
  JOURNAL_ARTICLE_BY_SLUG_QUERY,
  JOURNAL_ARTICLE_SLUGS_QUERY,
  PROCESS_STEPS_QUERY,
  PROJECTS_QUERY,
  PROJECT_BY_SLUG_QUERY,
  PROJECT_SLUGS_QUERY,
  SITE_SETTINGS_QUERY,
  SPEAKING_EVENTS_QUERY,
} from './queries'
import {
  AboutPageContent,
  HomePageContent,
  JournalArticle,
  Project,
  ProcessStepContent,
  SiteSettings,
  SpeakingEvent,
} from '../../types'

export const getSiteSettings = () => client.fetch<SiteSettings>(SITE_SETTINGS_QUERY)
export const getHomePage = () => client.fetch<HomePageContent>(HOME_PAGE_QUERY)
export const getAboutPage = () => client.fetch<AboutPageContent | null>(ABOUT_PAGE_QUERY)
export const getProjects = () => client.fetch<Project[]>(PROJECTS_QUERY)
export const getProjectBySlug = (slug: string) =>
  client.fetch<Project | null>(PROJECT_BY_SLUG_QUERY, { slug })
export const getProjectSlugs = () => client.fetch<{ id: string }[]>(PROJECT_SLUGS_QUERY)
export const getJournalArticles = () => client.fetch<JournalArticle[]>(JOURNAL_ARTICLES_QUERY)
export const getJournalArticleBySlug = (slug: string) =>
  client.fetch<JournalArticle | null>(JOURNAL_ARTICLE_BY_SLUG_QUERY, { slug })
export const getJournalArticleSlugs = () => client.fetch<{ id: string }[]>(JOURNAL_ARTICLE_SLUGS_QUERY)
export const getProcessSteps = () => client.fetch<ProcessStepContent[]>(PROCESS_STEPS_QUERY)
export const getSpeakingEvents = () => client.fetch<SpeakingEvent[]>(SPEAKING_EVENTS_QUERY)
