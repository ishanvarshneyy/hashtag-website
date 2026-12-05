import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react'
import { EditorialImage } from '../ui/EditorialImage'

export interface EventArtwork {
  src: string
  caption: string
}

export function EventGallery({ items }: { items: EventArtwork[] }): JSX.Element {
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const current = items[index]
  const move = (step: number) => setIndex(previous => (previous + step + items.length) % items.length)

  return (
    <section id="event-gallery" tabIndex={-1} className="event-panel event-gallery" aria-labelledby="event-gallery-heading">
      <h2 id="event-gallery-heading">Gallery</h2>
      <figure className="event-gallery-figure">
        <button ref={opener} type="button" className="event-gallery-open" aria-label={`Enlarge ${current.caption}`}
          onClick={() => dialog.current?.showModal()}>
          <EditorialImage key={current.src} src={current.src} alt="" loading="lazy" sizes="(max-width: 700px) 74vw, 450px" />
          <Maximize2 size={21} aria-hidden="true" />
        </button>
        <figcaption aria-live="polite">{current.caption} <span>{index + 1} / {items.length}</span></figcaption>
      </figure>
      {items.length > 1 && (
        <div className="event-gallery-controls">
          <button type="button" onClick={() => move(-1)}><ArrowLeft size={16} aria-hidden="true" /> Previous</button>
          <button type="button" onClick={() => move(1)}>Next <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      )}
      <dialog ref={dialog} className="event-gallery-dialog" aria-label="Event gallery artwork"
        onClose={() => opener.current?.focus({ preventScroll: true })}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault()
            move(e.key === 'ArrowLeft' ? -1 : 1)
          }
        }}>
        <div>
          <button type="button" aria-label="Close artwork" onClick={() => dialog.current?.close()}><X size={23} /></button>
          <EditorialImage src={current.src} alt={current.caption} loading="lazy" sizes="(max-width: 700px) 86vw, 640px" />
          <p aria-live="polite">{current.caption} · {index + 1} / {items.length}</p>
          {items.length > 1 && <div className="event-gallery-controls">
            <button type="button" onClick={() => move(-1)}>Previous</button>
            <button type="button" onClick={() => move(1)}>Next</button>
          </div>}
        </div>
      </dialog>
    </section>
  )
}
