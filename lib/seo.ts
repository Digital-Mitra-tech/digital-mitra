/**
 * Social share (Open Graph / Twitter) image for a page, rendered by /api/og.
 * Relative URLs resolve against metadataBase in app/layout.tsx.
 */
export function ogImages(title: string, subtitle?: string) {
  const params = new URLSearchParams({ title })
  if (subtitle) params.set("subtitle", subtitle)
  return [
    {
      url: `/api/og?${params.toString()}`,
      width: 1200,
      height: 630,
      alt: title,
    },
  ]
}
