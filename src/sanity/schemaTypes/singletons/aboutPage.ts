import { defineField, defineType } from 'sanity'

export const aboutPageType = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'gallery', title: 'Intro Gallery' },
    { name: 'story', title: 'Story' },
    { name: 'services', title: 'Services' },
    { name: 'speaking', title: 'Speaking & Seminars' },
    { name: 'mentorship', title: 'Mentorship' },
    { name: 'mentorshipModal', title: 'Mentorship Application Modal' },
    { name: 'bootcamp', title: 'Bootcamp' },
  ],
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'hero',
      fields: [
        { name: 'headlineLine1', type: 'string', description: 'e.g. "Design that earns"' },
        { name: 'headlineLine2', type: 'string', description: 'e.g. "its keep."' },
        { name: 'intro', type: 'text', rows: 2 },
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Intro Gallery',
      type: 'object',
      group: 'gallery',
      fields: [
        {
          name: 'images',
          title: 'Photos',
          type: 'array',
          description: 'Staggered photo strip below the hero. Any number of images works.',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'image', type: 'image', options: { hotspot: true } },
                { name: 'alt', title: 'Alt text', type: 'string' },
                {
                  name: 'focalPosition',
                  title: 'CSS object-position override',
                  type: 'string',
                  description: 'Optional. e.g. "center 68%" — leave blank for a plain centered crop.',
                },
              ],
              preview: { select: { title: 'alt', media: 'image' } },
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'story',
      title: 'Story',
      type: 'object',
      group: 'story',
      fields: [
        { name: 'paragraph', type: 'text', rows: 4, description: 'The "About Abdul" bio paragraph.' },
        {
          name: 'tags',
          title: 'Floating sticker words',
          type: 'array',
          of: [{ type: 'string' }],
          description: 'Warning: expects exactly 3 words — styled/positioned as 3 fixed corner stickers.',
        },
      ],
    }),
    defineField({
      name: 'services',
      title: 'Services',
      type: 'object',
      group: 'services',
      fields: [
        { name: 'eyebrowLabel', type: 'string', description: 'e.g. "Services"' },
        { name: 'heading', type: 'string', description: 'e.g. "Where I add value."' },
        { name: 'intro', type: 'text', rows: 2 },
        {
          name: 'items',
          title: 'Service cards',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'number', type: 'string', description: 'e.g. "01"' },
                { name: 'name', type: 'string' },
                { name: 'description', type: 'text', rows: 3 },
                { name: 'image', type: 'image', options: { hotspot: true } },
              ],
              preview: { select: { title: 'name', subtitle: 'number', media: 'image' } },
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'speakingSection',
      title: 'Speaking & Seminars intro',
      type: 'object',
      group: 'speaking',
      fields: [
        { name: 'eyebrowLabel', type: 'string', description: 'e.g. "Speaking & Seminars"' },
        { name: 'heading', type: 'string', description: 'e.g. "Talks, panels, and rooms full of designers."' },
      ],
    }),
    defineField({
      name: 'mentorship',
      type: 'object',
      group: 'mentorship',
      fields: [
        { name: 'eyebrowLabel', type: 'string', description: 'e.g. "Mentorship"' },
        { name: 'heading', type: 'string', description: 'e.g. "Helping designers find their direction."' },
        { name: 'description', type: 'text', rows: 3 },
        {
          name: 'designersMentoredCount',
          title: 'Designers mentored (count)',
          type: 'number',
        },
        {
          name: 'areas',
          title: 'Areas of mentorship',
          type: 'array',
          of: [{ type: 'string' }],
          description: 'e.g. "Portfolio Reviews", "Product & UX Guidance", "Career Guidance"',
        },
        {
          name: 'stats',
          title: 'Stats',
          type: 'array',
          description: 'Shown one at a time in a large-bold auto-advancing cycle beneath the intro paragraph.',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'value', type: 'string', description: 'e.g. "50+"' },
                { name: 'label', type: 'string', description: 'e.g. "Designers mentored"' },
              ],
              preview: { select: { title: 'value', subtitle: 'label' } },
            },
          ],
        },
        {
          name: 'testimonials',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'quote', type: 'text', rows: 3 },
                { name: 'name', type: 'string' },
                { name: 'role', type: 'string' },
                { name: 'photo', type: 'image', options: { hotspot: true } },
                {
                  name: 'areas',
                  title: 'Type of mentorship received',
                  type: 'array',
                  of: [{ type: 'string' }],
                  description: 'e.g. "Portfolio Review", "Career Guidance" — shown as pills on this mentee\'s card',
                },
              ],
              preview: { select: { title: 'name', subtitle: 'quote', media: 'photo' } },
            },
          ],
        },
        {
          name: 'featuredStories',
          title: 'Featured mentee stories',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'name', type: 'string' },
                { name: 'outcome', title: 'Story / outcome', type: 'text', rows: 3 },
                { name: 'photo', type: 'image', options: { hotspot: true } },
              ],
              preview: { select: { title: 'name', subtitle: 'outcome', media: 'photo' } },
            },
          ],
        },
        {
          name: 'images',
          title: 'Photos (sessions, screenshots, moments)',
          type: 'array',
          of: [{ type: 'image', options: { hotspot: true } }],
        },
        { name: 'ctaLabel', type: 'string', description: 'e.g. "Request Mentorship"' },
        { name: 'ctaLink', type: 'url' },
        {
          name: 'ctaVisible',
          title: 'Show CTA',
          type: 'boolean',
          description: 'Turn on when actively accepting mentees.',
          initialValue: false,
        },
      ],
    }),
    defineField({
      name: 'mentorshipModal',
      title: 'Mentorship Application Modal',
      type: 'object',
      group: 'mentorshipModal',
      fields: [
        {
          name: 'progressOptions',
          title: 'Progress options',
          type: 'array',
          of: [{ type: 'string' }],
          description: 'e.g. "Just starting out", "Early career (0–2 years)"',
        },
        { name: 'heading', type: 'string', description: 'e.g. "Let\'s get you mentored."' },
        { name: 'progressQuestion', type: 'string', description: 'e.g. "Where are you in your design journey right now?"' },
        { name: 'nameLabel', type: 'string', description: 'e.g. "Name"' },
        { name: 'namePlaceholder', type: 'string', description: 'e.g. "Your full name"' },
        { name: 'emailLabel', type: 'string', description: 'e.g. "Email"' },
        { name: 'emailPlaceholder', type: 'string', description: 'e.g. "you@example.com"' },
        { name: 'portfolioLabel', type: 'string', description: 'e.g. "Portfolio / LinkedIn"' },
        { name: 'portfolioPlaceholder', type: 'string', description: 'e.g. "e.g. link to your work"' },
        { name: 'messageLabel', type: 'string', description: 'e.g. "Why do you want AODZN to mentor you?"' },
        { name: 'messagePlaceholder', type: 'text', rows: 2 },
        { name: 'submitLabel', type: 'string', description: 'e.g. "Send application"' },
        { name: 'successHeading', type: 'string', description: 'e.g. "Application received."' },
        {
          name: 'successMessage',
          type: 'text',
          rows: 2,
          description: 'Shown after "Thanks, {name} — ". e.g. "I read every application myself and reach out when there\'s a fit."',
        },
      ],
    }),
    defineField({
      name: 'bootcamp',
      title: 'Bootcamp',
      type: 'object',
      group: 'bootcamp',
      fields: [
        { name: 'eyebrowLabel', type: 'string', description: 'e.g. "Bootcamp"' },
        { name: 'heading', type: 'string', description: 'e.g. "Our debut design bootcamp."' },
        { name: 'description', type: 'text', rows: 3 },
        {
          name: 'stats',
          title: 'Stats',
          type: 'array',
          description: 'Shown one at a time in the same carousel-card style as Mentorship and Speaking.',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'value', type: 'string', description: 'e.g. "20+"' },
                { name: 'label', type: 'string', description: 'e.g. "Applicants"' },
                { name: 'description', type: 'text', rows: 2 },
                { name: 'photo', type: 'image', options: { hotspot: true } },
              ],
              preview: { select: { title: 'value', subtitle: 'label', media: 'photo' } },
            },
          ],
        },
        { name: 'ctaLabel', type: 'string', description: 'e.g. "Apply Now"' },
        { name: 'ctaLink', type: 'url' },
        {
          name: 'ctaVisible',
          title: 'Show CTA',
          type: 'boolean',
          description: 'Turn on when actively accepting applications.',
          initialValue: false,
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: 'About Page' }
    },
  },
})
