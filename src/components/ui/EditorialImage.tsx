import type { ImgHTMLAttributes } from 'react'
import imageDimensions from '../../constants/editorialImages.json'

const images: Record<string, { width: number; height: number; srcSet?: string }> = imageDimensions

export function getEditorialPreview(src: string): string {
  return images[src]?.srcSet?.split(' ')[0] ?? src
}

export function EditorialImage({ src, ...props }: ImgHTMLAttributes<HTMLImageElement> & { src: string }): JSX.Element {
  const image = images[src]
  return <img src={src} width={image?.width} height={image?.height} srcSet={image?.srcSet} decoding="async" {...props} />
}
