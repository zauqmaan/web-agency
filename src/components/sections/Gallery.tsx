import GalleryGrid from './GalleryGrid'
import type { SectionProps } from '@/types/template'

/**
 * Gallery. Server Component, following the pattern set by Hero — the section
 * chrome and the empty state stay on the server; only the thumbnails and the
 * lightbox cross into the client, in GalleryGrid.
 *
 * Variants:
 *   masonry — staggered tiles of differing heights.
 *   grid    — uniform square tiles. The default.
 */
export default function Gallery({ data, variant, label }: SectionProps) {
  const { gallery } = data
  const heading = label ?? 'Gallery'

  return (
    <section data-variant={variant} className="bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <h2 className="mb-8 text-3xl font-bold text-balance text-text sm:text-4xl">{heading}</h2>

        {/* Zero images renders a short line rather than nothing: this component
         *  also backs the /gallery page, where returning null would leave a
         *  blank page. Same call as ServicesGrid (CLAUDE.md §6). */}
        {gallery.length === 0 ? (
          <p className="text-text/60">
            There are no photos here yet — please check back soon.
          </p>
        ) : (
          <GalleryGrid items={gallery} variant={variant === 'masonry' ? 'masonry' : 'grid'} />
        )}
      </div>
    </section>
  )
}
