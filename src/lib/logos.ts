import type { ImageMetadata } from 'astro'

const logoModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/logos/*.{png,jpg,jpeg,webp,svg}',
  { eager: true }
)

/**
 * Resolve a logo filename inside `src/assets/images/logos/` to its bundled asset metadata.
 */
export function resolveLogo(filename?: string): ImageMetadata | undefined {
  if (!filename) return undefined
  const key = `/src/assets/images/logos/${filename}`
  return logoModules[key]?.default
}
