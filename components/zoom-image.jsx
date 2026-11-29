'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

/**
 * Иллюстрация статьи: в колонке показывается уменьшенной, по клику
 * открывается во весь экран — на скриншотах досок иначе не прочитать текст.
 */
export default function ZoomImage({ src, alt, caption, width, height }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  return (
    <figure className="post-figure">
      <button
        type="button"
        className="post-figure-zoom"
        onClick={() => setOpen(true)}
        aria-label={`Открыть иллюстрацию во весь экран: ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 1023px) 100vw, 660px"
        />
      </button>
      {caption ? <figcaption className="post-figure-caption">{caption}</figcaption> : null}
      {open ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setOpen(false)}
            aria-label="Закрыть иллюстрацию"
          >
            ×
          </button>
          {/* Полноразмерный файл из public — без оптимизации, чтобы текст был резким */}
          <img src={src} alt={alt} />
        </div>
      ) : null}
    </figure>
  )
}
