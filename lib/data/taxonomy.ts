import type { Author, Category } from '@/lib/types'

export const categories: Category[] = [
  {
    slug: 'world',
    name: 'World News',
    shortName: 'World',
    description:
      'Diplomacy, climate, conflict and the decisions shaping life across every continent.',
  },
  {
    slug: 'war',
    name: 'War',
    shortName: 'War',
    description:
      'Conflict, security and the human impact of wars around the world.',
  },
  {
    slug: 'technology',
    name: 'Technology',
    shortName: 'Technology',
    description:
      'Artificial intelligence, chips, batteries and the companies building what comes next.',
  },
  {
    slug: 'science',
    name: 'Science & Space',
    shortName: 'Science',
    description:
      'Discoveries from the lab bench to the edge of the observable universe.',
  },
  {
    slug: 'business',
    name: 'Business',
    shortName: 'Business',
    description:
      'Markets, trade and the economic forces behind the headlines.',
  },
  {
    slug: 'health',
    name: 'Health',
    shortName: 'Health',
    description:
      'Medicine, public health and evidence-based guidance for living well.',
  },
  {
    slug: 'history',
    name: 'History',
    shortName: 'History',
    description:
      'Excavations, archives and the stories of how we got here.',
  },
  {
    slug: 'facts',
    name: 'Amazing Facts',
    shortName: 'Facts',
    description:
      'Verified, surprising and often delightful facts about the natural world.',
  },
  {
    slug: 'entertainment',
    name: 'Entertainment',
    shortName: 'Entertainment',
    description:
      'Film, music and culture, plus the business of how we are entertained.',
  },
]

export const authors: Author[] = [
  {
    id: 'elena-marquez',
    name: 'Elena Márquez',
    role: 'World Affairs Correspondent',
    initials: 'EM',
    bio: 'Elena has reported from more than 40 countries and covers climate diplomacy and international institutions.',
  },
  {
    id: 'david-okafor',
    name: 'David Okafor',
    role: 'Technology Editor',
    initials: 'DO',
    bio: 'David leads FactVerse technology coverage, with a focus on semiconductors, AI and energy.',
  },
  {
    id: 'priya-raman',
    name: 'Priya Raman',
    role: 'Science Correspondent',
    initials: 'PR',
    bio: 'Priya trained as an astrophysicist before turning to journalism. She covers space and physical sciences.',
  },
  {
    id: 'james-whitfield',
    name: 'James Whitfield',
    role: 'Business & Economics Editor',
    initials: 'JW',
    bio: 'James writes about markets, central banks and global trade from the FactVerse London bureau.',
  },
  {
    id: 'sofia-lindqvist',
    name: 'Dr. Sofia Lindqvist',
    role: 'Health Correspondent',
    initials: 'SL',
    bio: 'A former clinician, Sofia translates medical research into clear, practical reporting.',
  },
  {
    id: 'marcus-chen',
    name: 'Marcus Chen',
    role: 'History & Culture Writer',
    initials: 'MC',
    bio: 'Marcus writes about archaeology, archives and the long view of human civilisation.',
  },
  {
    id: 'amara-nwosu',
    name: 'Amara Nwosu',
    role: 'Entertainment Reporter',
    initials: 'AN',
    bio: 'Amara covers film festivals, live music and the global creative economy.',
  },
]
