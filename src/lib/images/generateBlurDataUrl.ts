import sharp from 'sharp'

export type CoverBlur = {
  blurLight: string
  blurDark: string
}

const BLUR_WIDTH = 16

/**
 * Builds tiny theme-aware blur placeholders for next/image.
 * Fails silently so post fetching never breaks on a bad cover URL.
 */
export async function generateCoverBlur(imageUrl: string): Promise<CoverBlur | undefined> {
  try {
    const response = await fetch(imageUrl, {
      cache: 'no-store',
      signal: AbortSignal.timeout(15_000),
    })
    if (!response.ok) return undefined

    const buffer = Buffer.from(await response.arrayBuffer())

    const [light, dark] = await Promise.all([
      sharp(buffer)
        .resize(BLUR_WIDTH, BLUR_WIDTH, { fit: 'inside' })
        .webp({ quality: 20 })
        .toBuffer(),
      sharp(buffer)
        .resize(BLUR_WIDTH, BLUR_WIDTH, { fit: 'inside' })
        .modulate({ brightness: 0.75 })
        .webp({ quality: 20 })
        .toBuffer(),
    ])

    return {
      blurLight: `data:image/webp;base64,${light.toString('base64')}`,
      blurDark: `data:image/webp;base64,${dark.toString('base64')}`,
    }
  } catch {
    return undefined
  }
}
