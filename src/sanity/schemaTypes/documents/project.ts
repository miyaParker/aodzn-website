import { defineField, defineType } from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  groups: [
    { name: 'overview', title: 'Overview', default: true },
    { name: 'caseStudy', title: 'Case Study' },
    { name: 'brandIdentity', title: 'Brand Identity' },
    { name: 'media', title: 'Media & Style' },
  ],
  fields: [
    defineField({
      name: 'order',
      title: 'Display order',
      type: 'number',
      description: 'Lower numbers appear first in the homepage scroller and Works grid.',
      validation: (rule) => rule.required(),
      group: 'overview',
    }),
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
      group: 'overview',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (rule) => rule.required(),
      description: 'Used in the case study URL: /works/{slug}',
      group: 'overview',
    }),
    defineField({ name: 'subtitle', type: 'text', rows: 2, group: 'overview' }),
    defineField({
      name: 'category',
      type: 'string',
      description: 'Small eyebrow label, e.g. "FEATURED PROJECT" or "FINTECH & LIQUIDITY"',
      group: 'overview',
    }),
    defineField({
      name: 'type',
      type: 'string',
      options: { list: ['Branding', 'Product Design'] },
      validation: (rule) => rule.required(),
      group: 'overview',
    }),
    defineField({ name: 'domain', type: 'string', group: 'overview' }),
    defineField({ name: 'description', type: 'text', rows: 3, group: 'overview' }),
    defineField({
      name: 'tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      group: 'overview',
    }),
    defineField({ name: 'client', type: 'string', group: 'overview' }),
    defineField({ name: 'year', type: 'string', group: 'overview' }),
    defineField({ name: 'role', type: 'string', group: 'overview' }),
    defineField({
      name: 'metrics',
      type: 'array',
      group: 'overview',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', type: 'string' },
            { name: 'value', type: 'string' },
          ],
          preview: { select: { title: 'value', subtitle: 'label' } },
        },
      ],
    }),
    defineField({
      name: 'screens',
      title: 'Screen previews',
      type: 'array',
      group: 'overview',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', type: 'string' },
            { name: 'subtitle', type: 'string' },
            {
              name: 'type',
              type: 'string',
              options: { list: ['wallet', 'ride', 'analytics', 'ai-editor'] },
            },
          ],
          preview: { select: { title: 'title', subtitle: 'subtitle' } },
        },
      ],
    }),
    defineField({
      name: 'image',
      title: 'Card image',
      type: 'image',
      options: { hotspot: true },
      group: 'media',
    }),
    defineField({ name: 'logo', title: 'Logo', type: 'image', group: 'media' }),
    defineField({ name: 'primaryColor', type: 'string', group: 'media' }),
    defineField({ name: 'accentColor', type: 'string', group: 'media' }),
    defineField({
      name: 'mockupType',
      type: 'string',
      options: { list: ['twin-mobile', 'desktop-tablet', '3d-card'] },
      group: 'media',
    }),
    defineField({
      name: 'caseStudy',
      type: 'object',
      group: 'caseStudy',
      fields: [
        defineField({ name: 'overview', type: 'text', rows: 3 }),
        defineField({ name: 'challengeHeadline', type: 'string' }),
        defineField({ name: 'challenge', type: 'text', rows: 3 }),
        defineField({ name: 'solutionHeadline', type: 'string' }),
        defineField({ name: 'solution', type: 'text', rows: 3 }),
        defineField({ name: 'quote', type: 'text', rows: 2 }),
        defineField({ name: 'principle', type: 'string' }),
        defineField({ name: 'growthHeadline', type: 'string' }),
        defineField({ name: 'growth', type: 'text', rows: 3 }),
        defineField({ name: 'outcomes', type: 'array', of: [{ type: 'string' }] }),
        defineField({ name: 'features', type: 'array', of: [{ type: 'string' }] }),
        defineField({
          name: 'gallery',
          type: 'array',
          of: [{ type: 'image', options: { hotspot: true } }],
          description: 'Images cycled through the case study gallery sections.',
        }),
        defineField({ name: 'video', type: 'file', options: { accept: 'video/*' } }),
      ],
    }),
    defineField({
      name: 'brandIdentity',
      title: 'Brand Identity',
      description: 'Powers the Brand Design case study template — used when Type is set to "Branding".',
      type: 'object',
      group: 'brandIdentity',
      hidden: ({ document }) => document?.type !== 'Branding',
      fields: [
        defineField({
          name: 'story',
          title: 'Brand story — name meaning',
          description: 'What the name means. Shown as the bold opening paragraph.',
          type: 'text',
          rows: 4,
        }),
        defineField({
          name: 'storyDetail',
          title: 'Brand story — what it connects',
          description: 'Optional follow-up paragraph, e.g. what the brand actually does or brings together. Leave blank to show only the name meaning above.',
          type: 'text',
          rows: 4,
        }),
        defineField({
          name: 'storyClosing',
          title: 'Brand story — closing paragraph',
          description: 'Optional second pair, shown after the second Story image at the bottom of the section. Leave blank to end the section after the image above.',
          type: 'text',
          rows: 4,
        }),
        defineField({
          name: 'storyClosingDetail',
          title: 'Brand story — closing paragraph detail',
          description: 'Optional follow-up to the closing paragraph above. Leave blank to show only the closing paragraph.',
          type: 'text',
          rows: 4,
        }),
        defineField({
          name: 'storyHeadline',
          title: 'Brand Story headline',
          description: 'Short, huge-type headline for the pinned Brand Story panel, e.g. "The Story Behind The Name".',
          type: 'string',
        }),
        defineField({ name: 'missionStatement', title: 'Mission statement', type: 'text', rows: 2 }),
        defineField({
          name: 'missionBandColor',
          title: 'Mission band colour',
          description: 'Background for the full-bleed Mission statement band. Leave blank to fall back to Primary Color.',
          type: 'string',
        }),
        defineField({
          name: 'principles',
          title: 'Core principles',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'title', type: 'string' },
                { name: 'description', type: 'text', rows: 2 },
              ],
              preview: { select: { title: 'title', subtitle: 'description' } },
            },
          ],
        }),
        defineField({
          name: 'pillars',
          title: 'Brand pillars',
          description: 'e.g. Move / Send / Pay / Earn — the brand\'s core service or value pillars.',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'label', type: 'string' },
                { name: 'description', type: 'text', rows: 2 },
                {
                  name: 'color',
                  title: 'Card colour',
                  description: 'Overrides the automatic palette colour for this card — set it when the automatic pick collides with a neighbouring section.',
                  type: 'string',
                },
              ],
              preview: { select: { title: 'label', subtitle: 'description' } },
            },
          ],
        }),
        defineField({
          name: 'identityHeadline',
          title: 'Identity headline',
          description: 'Short, huge-type headline for the pinned Identity panel, e.g. "The Mark Behind The Brand".',
          type: 'string',
        }),
        defineField({
          name: 'logoConcept',
          title: 'Logo & brandmark concept',
          description: 'Explains the thinking behind the mark — pairs with the Logo image in Media & Style. Shown as the bold opening paragraph.',
          type: 'text',
          rows: 4,
        }),
        defineField({
          name: 'logoConceptDetail',
          title: 'Logo & brandmark concept — detail',
          description: 'Optional follow-up paragraph, e.g. what specific elements of the mark represent. Leave blank to show only the concept above.',
          type: 'text',
          rows: 4,
        }),
        defineField({
          name: 'logoConstruction',
          title: 'Logo construction',
          description: 'The grid/geometry diagram showing how the mark is built.',
          type: 'image',
          options: { hotspot: true },
        }),
        defineField({
          name: 'logoMeaning',
          title: 'Logo meaning',
          description: 'Keyword breakdown of what the mark represents, e.g. Movement, Growth, Innovation.',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'keyword', type: 'string' },
                { name: 'description', type: 'text', rows: 2 },
              ],
              preview: { select: { title: 'keyword', subtitle: 'description' } },
            },
          ],
        }),
        defineField({
          name: 'colorPalette',
          title: 'Colour palette',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'name', type: 'string' },
                { name: 'hex', title: 'Hex value', type: 'string', description: 'e.g. #155EEF' },
                { name: 'role', title: 'Role / meaning', type: 'string' },
              ],
              preview: {
                select: { title: 'name', subtitle: 'hex' },
              },
            },
          ],
        }),
        defineField({
          name: 'accentBandColor',
          title: 'Accent band colour',
          description:
            'Background for the hero banner and the Brand Story / Identity section bands. Leave blank to fall back to a darkened Primary Color. Use a dark colour here — the navbar logo and menu button turn white on top of this banner while the page is unscrolled, so a light accent band will make them hard to read.',
          type: 'string',
        }),
        defineField({
          name: 'accentBandTextColor',
          title: 'Accent band text colour',
          description:
            'Text colour used on those same sections (hero title, Sector/Year labels). Leave blank to fall back to Primary Color.',
          type: 'string',
        }),
        defineField({
          name: 'typography',
          title: 'Typography',
          type: 'object',
          fields: [
            { name: 'typefaceName', title: 'Typeface name', type: 'string' },
            { name: 'description', type: 'text', rows: 3 },
            {
              name: 'attributes',
              title: 'Attributes',
              description: 'e.g. Modern, Clean, Geometric, Accessible',
              type: 'array',
              of: [{ type: 'string' }],
              options: { layout: 'tags' },
            },
          ],
        }),
        defineField({
          name: 'toneOfVoice',
          title: 'Tone of voice',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'trait', type: 'string' },
                { name: 'description', type: 'text', rows: 2 },
              ],
              preview: { select: { title: 'trait', subtitle: 'description' } },
            },
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'subtitle', order: 'order', media: 'image' },
    prepare({ title, subtitle, order, media }) {
      return { title: `${order ?? '–'} · ${title}`, subtitle, media }
    },
  },
})
