import { motion } from 'framer-motion'
import DesignCollectionRow, { type MediaItem, type MediaKind } from '../components/DesignCollectionRow'
import { designCollections } from '../data/designs'

// Every image in src/assets/designs/<slug>/ belongs to the collection with that slug.
const modules = import.meta.glob('../assets/designs/*/*.{png,jpg,jpeg,webp,svg,mp4,webm}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

// "<name>-cover.jpg" is used as the poster of "<name>.mp4" and isn't shown as its own item.
const COVER = /^(.+)-cover\.(png|jpe?g|webp|svg)$/i

const mediaBySlug = new Map<string, { name: string; src: string; kind: MediaKind }[]>()
const coversBySlug = new Map<string, Map<string, string>>()
for (const path in modules) {
  const parts = path.split('/')
  const slug = parts[parts.length - 2]
  const name = parts[parts.length - 1]
  const cover = COVER.exec(name)
  if (cover) {
    const covers = coversBySlug.get(slug) ?? new Map<string, string>()
    covers.set(cover[1], modules[path])
    coversBySlug.set(slug, covers)
    continue
  }
  const kind: MediaKind = /\.(mp4|webm)$/i.test(name) ? 'video' : 'image'
  mediaBySlug.set(slug, [...(mediaBySlug.get(slug) ?? []), { name, src: modules[path], kind }])
}

function mediaFor(slug: string): MediaItem[] {
  return (mediaBySlug.get(slug) ?? [])
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
    .map(({ name, src, kind }) => ({
      src,
      kind,
      poster: kind === 'video' ? coversBySlug.get(slug)?.get(name.replace(/\.[^.]+$/, '')) : undefined,
    }))
}

export default function Designs() {
  const collections = designCollections
    .map((collection) => ({ collection, media: mediaFor(collection.slug) }))
    .filter((entry) => entry.media.length > 0 || entry.collection.youtube)

  return (
    <section className="mx-auto max-w-6xl px-6 pt-32 pb-24">
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-accent text-sm font-medium tracking-widest uppercase mb-3"
        >
          Designs
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-display text-3xl sm:text-4xl font-semibold"
        >
          Work from my AIESEC days
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-text-muted mt-4 max-w-xl mx-auto"
        >
          Stories, posts, campaign videos and event edits I made for AIESEC. Scroll sideways through each set.
        </motion.p>
      </div>

      <div className="flex flex-col gap-20">
        {collections.map(({ collection, media }) => (
          <DesignCollectionRow key={collection.slug} collection={collection} media={media} />
        ))}
      </div>
    </section>
  )
}
