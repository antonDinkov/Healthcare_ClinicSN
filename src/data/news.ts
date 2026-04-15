export interface NewsItemData {
  id: string
  title: string
  summary: string
  category: string
  publishedAt: string
  readTime: string
  author: string
  content: string[]
  highlight: string
}

export interface NewsItem extends NewsItemData {
  slug: string
}

const slugify = (value: string) =>
  value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const newsSeed: NewsItemData[] = [
  {
    id: '1',
    title: 'Clinic launches same-day respiratory care program',
    summary:
      'Patients with acute cough, fever, and breathing concerns can now book same-day assessments with our pulmonary team.',
    category: 'Care Update',
    publishedAt: '2026-04-12',
    readTime: '4 min read',
    author: 'Clinic Editorial Team',
    highlight: 'Same-day visits now open for respiratory symptoms.',
    content: [
      'The new rapid-access pathway helps patients receive a focused evaluation the day symptoms begin.',
      'Each visit includes triage, imaging referrals when needed, and follow-up instructions built around recovery and safety.',
      'Appointments can be reserved online or by phone for patients who need a faster response than a standard primary care visit.',
    ],
  },
  {
    id: '2',
    title: 'New pediatric wellness evenings added for working families',
    summary:
      'Extended-hours pediatric visits now run twice a week to make vaccines, growth checks, and counseling easier to schedule.',
    category: 'Community',
    publishedAt: '2026-04-08',
    readTime: '3 min read',
    author: 'Dr. Elena Ruiz',
    highlight: 'Evening pediatric clinic times are now available.',
    content: [
      'The clinic added evening sessions after families asked for after-work and after-school options.',
      'The program includes immunizations, developmental screenings, and nutrition guidance with the same care team patients already know.',
      'Families can now coordinate yearly checkups without taking time off during the day.',
    ],
  },
  {
    id: '3',
    title: 'How digital follow-ups are improving chronic care outcomes',
    summary:
      'Secure post-visit check-ins help patients stay on track with blood pressure, diabetes, and medication changes.',
    category: 'Research',
    publishedAt: '2026-03-31',
    readTime: '5 min read',
    author: 'Clinical Insights Desk',
    highlight: 'Follow-up messages are reducing missed care steps.',
    content: [
      'Remote follow-ups are giving clinicians a clearer picture of recovery between visits.',
      'Patients can confirm measurements, report side effects, and ask questions without waiting for a return appointment.',
      'The early results show better medication adherence and fewer gaps in care plans.',
    ],
  },
]

export const newsItems: NewsItem[] = newsSeed.map((item) => ({
  ...item,
  slug: slugify(item.title),
}))

export const getNewsItemBySlug = (slug: string) =>
  newsItems.find((item) => item.slug === slug)
