import { defineField, defineType } from 'sanity'

export const aboutPageType = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  groups: [
    { name: 'speaking', title: 'Speaking & Seminars', default: true },
    { name: 'mentorship', title: 'Mentorship' },
    { name: 'bootcamp', title: 'Bootcamp' },
  ],
  fields: [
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
