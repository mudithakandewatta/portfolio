export type DesignFormat = 'story' | 'post' | 'video'

export interface DesignCollection {
  /** Folder name inside src/assets/designs/ — every image/video dropped there shows up automatically, in numeric filename order. */
  slug: string
  title: string
  description: string
  tools?: string[]
  /** story = 9:16 images, post = 4:5 images, video = 9:16 mp4 files (add "1-cover.jpg" next to "1.mp4" for a cover) */
  format: DesignFormat
  /** YouTube video id — shows an embedded player instead of a scrollable strip (no folder needed). */
  youtube?: string
}

export const designCollections: DesignCollection[] = [
  {
    slug: 'National-stories',
    title: 'Outgoing Global Volunteer – National Stories',
    description:
      "Instagram stories promoting Outgoing Global Volunteer that went out nationally across AIESEC in Sri Lanka's social media.",
    format: 'story',
  },
  {
    slug: 'Past-delegate-stories',
    title: "Past Delegate Stories – SHEvolve '26",
    description:
      "A campaign that attracted new delegates to SHEvolve '26 through the experiences of past delegates.",
    format: 'post',
  },
  {
    slug: 'Aquatica',
    title: 'Aquatica – Volunteer Abroad',
    description:
      'Posts promoting Aquatica, a sea-creature care project at Underwater World Langkawi in Malaysia, made to attract local people to volunteer abroad.',
    format: 'post',
  },
  {
    slug: 'Mall-Interviews',
    title: "Voices Before SHEvolve '26 – Mall Interviews",
    description:
      "An external campaign promoting SHEvolve '26 at a shopping mall, built as a short-interview series with people we met there.",
    format: 'video',
  },
  {
    slug: 'shevolve-25-after-movie',
    title: "SHEvolve '25 – After Movie",
    description: "The SHEvolve 2025 after movie, which I edited on the day of the event.",
    format: 'video',
    youtube: 'vYoV3gftm8w',
  },
]
