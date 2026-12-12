import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import type { DesignCollection } from '../data/designs'

export type MediaKind = 'image' | 'video'
export interface MediaItem {
  src: string
  kind: MediaKind
  poster?: string
}

const formatLabel = {
  story: 'Instagram Stories',
  post: 'Instagram Posts',
  video: 'Video',
} as const

const frameClass = {
  story: 'aspect-[9/16]',
  post: 'aspect-[4/5]',
  video: 'aspect-[9/16]',
} as const

export default function DesignCollectionRow({
  collection,
  media,
}: {
  collection: DesignCollection
  media: MediaItem[]
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ atStart: true, atEnd: false })

  const updateEdges = useCallback(() => {
    const el = scroller.current
    if (!el) return
    setEdges({
      atStart: el.scrollLeft <= 4,
      atEnd: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    })
  }, [])

  useEffect(() => {
    updateEdges()
    window.addEventListener('resize', updateEdges)
    return () => window.removeEventListener('resize', updateEdges)
  }, [updateEdges, media.length])

  function scrollByPage(direction: 1 | -1) {
    const el = scroller.current
    if (!el) return
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  const hasOverflow = !(edges.atStart && edges.atEnd)

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="grid lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] gap-8 lg:gap-12 items-center"
    >
      <div>
        <p className="text-accent text-xs font-medium tracking-widest uppercase mb-3">
          {formatLabel[collection.format]}
        </p>
        <h2 className="font-display text-2xl font-semibold leading-snug mb-4">{collection.title}</h2>
        <p className="text-text-muted text-sm leading-relaxed">{collection.description}</p>
        {collection.tools && collection.tools.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-5">
            {collection.tools.map((tool) => (
              <span
                key={tool}
                className="text-xs px-2.5 py-1 rounded-full bg-surface-2 text-text-muted border border-border"
              >
                {tool}
              </span>
            ))}
          </div>
        )}
      </div>

      {collection.youtube ? (
        <div className="aspect-video w-full overflow-hidden rounded-2xl border border-border bg-surface">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${collection.youtube}`}
            title={collection.title}
            className="h-full w-full"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="relative min-w-0">
          <div
            ref={scroller}
            onScroll={updateEdges}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:thin]"
          >
            {media.map((item, i) => (
              <div
                key={item.src}
                className={`${frameClass[collection.format]} h-[26rem] shrink-0 snap-start rounded-2xl overflow-hidden border border-border bg-surface`}
              >
                {item.kind === 'video' ? (
                  <video
                    src={item.poster ? item.src : `${item.src}#t=0.1`}
                    poster={item.poster}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={`${collection.title} – ${i + 1}`}
                    className="h-full w-full bg-black object-contain"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={`${collection.title} – ${i + 1}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                )}
              </div>
            ))}
          </div>

          {hasOverflow && (
            <>
              <button
                type="button"
                onClick={() => scrollByPage(-1)}
                disabled={edges.atStart}
                aria-label="Scroll designs left"
                className="absolute left-2 top-1/2 -translate-y-1/2 flex items-center justify-center h-10 w-10 rounded-full bg-surface/90 border border-border text-text backdrop-blur shadow-lg hover:border-accent transition-colors disabled:opacity-0 disabled:pointer-events-none"
              >
                <FiChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollByPage(1)}
                disabled={edges.atEnd}
                aria-label="Scroll designs right"
                className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center h-10 w-10 rounded-full bg-surface/90 border border-border text-text backdrop-blur shadow-lg hover:border-accent transition-colors disabled:opacity-0 disabled:pointer-events-none"
              >
                <FiChevronRight size={18} />
              </button>
            </>
          )}
        </div>
      )}
    </motion.section>
  )
}
