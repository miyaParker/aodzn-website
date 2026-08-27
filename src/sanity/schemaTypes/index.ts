import { type SchemaTypeDefinition } from 'sanity'

import { projectType } from './documents/project'
import { journalArticleType } from './documents/journalArticle'
import { processStepType } from './documents/processStep'
import { speakingEventType } from './documents/speakingEvent'
import { siteSettingsType } from './singletons/siteSettings'
import { homePageType } from './singletons/homePage'
import { aboutPageType } from './singletons/aboutPage'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    projectType,
    journalArticleType,
    processStepType,
    speakingEventType,
    siteSettingsType,
    homePageType,
    aboutPageType,
  ],
}
