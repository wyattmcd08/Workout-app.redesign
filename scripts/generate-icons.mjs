/**
 * Generates PWA PNG icons from the SVG favicon.
 * Run: node scripts/generate-icons.mjs
 * Requires: npm install -D sharp
 */
import { readFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dir = dirname(fileURLToPath(import.meta.url))
const root  = join(__dir, '..')

// Try to use sharp if available
try {
  const sharp = (await import('sharp')).default
  const svg   = readFileSync(join(root, 'public/favicon.svg'))

  for (const size of [192, 512]) {
    await sharp(svg)
      .resize(size, size)
      .png()
      .toFile(join(root, `public/pwa-${size}x${size}.png`))
    console.log(`✓ pwa-${size}x${size}.png`)
  }

  // apple-touch-icon 180×180
  await sharp(svg).resize(180, 180).png().toFile(join(root, 'public/apple-touch-icon.png'))
  console.log('✓ apple-touch-icon.png')
  console.log('Done.')
} catch (err) {
  console.warn('sharp not available, creating placeholder icons…')

  // Minimal valid 1×1 purple PNG (base64) as absolute fallback
  const tiny = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    'base64'
  )
  writeFileSync(join(root, 'public/pwa-192x192.png'), tiny)
  writeFileSync(join(root, 'public/pwa-512x512.png'), tiny)
  writeFileSync(join(root, 'public/apple-touch-icon.png'), tiny)
  console.log('Placeholder icons written.')
}
