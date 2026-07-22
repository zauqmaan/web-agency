// TODO: DELETE BEFORE LAUNCH.
// Temporary component gallery. Every UI primitive, every variant, every size,
// so the whole set can be eyeballed at 320 / 768 / 1024 / 1440px and tabbed
// through for focus visibility (CLAUDE.md §8).
import type { Metadata } from 'next'
import TestUiGallery from './TestUiGallery'

export const metadata: Metadata = {
  title: 'UI component gallery',
  robots: { index: false, follow: false },
}

export default function TestUiPage() {
  return <TestUiGallery />
}
