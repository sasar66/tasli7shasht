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
    defineField({
      name: 'seoTitle',
      title: 'عنوان السيو (SEO Title)',
      type: 'string',
      description:
        'العنوان الذي يظهر في نتائج بحث جوجل (يفضّل 50 إلى 60 حرفاً). إذا تُرك فارغاً سيُستخدم عنوان المقال تلقائياً.',
      validation: (Rule) =>
        Rule.max(65).warning('يفضّل ألا يتجاوز عنوان السيو 60 حرفاً حتى لا يُقتطع في جوجل.'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'وصف السيو (Meta Description)',
      type: 'text',
      rows: 3,
      description:
        'الوصف المختصر الذي يظهر أسفل العنوان في جوجل (يفضّل 140 إلى 160 حرفاً). إذا تُرك فارغاً سيُستخدم الوصف المختصر للمقال.',
      validation: (Rule) =>
        Rule.max(165).warning('يفضّل ألا يتجاوز وصف السيو 160 حرفاً لظهور مثالي في نتائج البحث.'),
    }),
    defineField({
      name: 'keywords',
      title: 'الكلمات المفتاحية (Keywords)',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
      description: 'اكتب الكلمة المفتاحية ثم اضغط Enter لإضافتها كـ Tag.',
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