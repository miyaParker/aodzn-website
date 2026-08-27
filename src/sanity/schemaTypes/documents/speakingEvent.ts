import { defineField, defineType } from 'sanity'

export const speakingEventType = defineType({
  name: 'speakingEvent',
  title: 'Speaking Event',
  type: 'document',
  fields: [
    defineField({
      name: 'order',
      title: 'Display order',
      type: 'number',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'name', title: 'Event / seminar name', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'topic', title: 'Talk topic / title', type: 'string' }),
    defineField({ name: 'location', type: 'string' }),
    defineField({ name: 'date', type: 'date' }),
    defineField({
      name: 'role',
      type: 'string',
      description: 'e.g. Speaker, Panellist, Workshop Facilitator, Guest — or any custom role.',
    }),
    defineField({ name: 'description', title: '1–2 sentence description', type: 'text', rows: 3 }),
    defineField({
      name: 'photos',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'videoClips',
      title: 'Video clips',
      type: 'array',
      of: [{ type: 'file', options: { accept: 'video/*' } }],
    }),
    defineField({
      name: 'videoLinks',
      title: 'Video links',
      description: 'External links (YouTube, Vimeo, etc.) where a clip isn\'t uploaded directly.',
      type: 'array',
      of: [{ type: 'url' }],
    }),
    defineField({
      name: 'eventLink',
      title: 'Event / recording link',
      type: 'url',
    }),
    defineField({
      name: 'archived',
      type: 'boolean',
      description: 'Hides this event from the site without deleting it.',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'topic', order: 'order', media: 'photos.0', archived: 'archived' },
    prepare({ title, subtitle, order, media, archived }) {
      return { title: `${order ?? '–'} · ${title}${archived ? ' (archived)' : ''}`, subtitle, media }
    },
  },
})
