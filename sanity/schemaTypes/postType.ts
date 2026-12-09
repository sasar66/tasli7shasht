import { defineField, defineType } from 'sanity'

export const postType = defineType({
  name: 'post',
  title: 'المقالات',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'عنوان المقال',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'رابط المقال (Slug)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'وصف مختصر (للسيو وكارت المقال)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'mainImage',
      title: 'الصورة الرئيسية للمقال',
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'وصف الصورة (Alt Text)',
        },
      ],
    }),
    defineField({
      name: 'publishedAt',
      title: 'تاريخ النشر',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'contentMode',
      title: 'طريقة كتابة المحتوى',
      type: 'string',
      options: {
        list: [
          { title: 'محرر عادي (نص منسق وصور)', value: 'rich' },
          { title: 'كود HTML مخصص', value: 'html' },
        ],
        layout: 'radio',
      },
      initialValue: 'rich',
    }),
    defineField({
      name: 'body',
      title: 'محتوى المقال (محرر عادي)',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', type: 'string', title: 'وصف الصورة' },
          ],
        },
      ],
      hidden: ({ document }) => document?.contentMode === 'html',
    }),
    defineField({
      name: 'htmlContent',
      title: 'محتوى المقال (HTML)',
      description: 'اكتب أو الصق كود HTML الخاص بالمقال هنا مباشرة',
      type: 'text',
      rows: 22,
      hidden: ({ document }) => document?.contentMode !== 'html',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'mainImage',
      mode: 'contentMode',
    },
    prepare({ title, media, mode }) {
      return {
        title,
        subtitle: mode === 'html' ? 'وضع HTML' : 'محرر عادي',
        media,
      }
    },
  },
})