import type { ImageMetadata } from 'astro'

const evidenceModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/evidence/*.{png,jpg,jpeg,webp,svg}',
  { eager: true }
)

/**
 * Resolve an evidence photo filename inside `src/assets/images/evidence/`
 * or pass through a `/public` relative URL path.
 */
export function resolveEvidence(file?: string): string | undefined {
  if (!file) return undefined
  if (file.startsWith('/')) return file
  const key = `/src/assets/images/evidence/${file}`
  return evidenceModules[key]?.default?.src
}
