import { useEffect, useId, useRef } from "react"

export default function PopUpWindows({ name, variant, onClose, children }) {
  const dialogRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    dialogRef.current.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className={`project-popup project-card--${variant}`}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.close()
        }
      }}
    >
      <div className="project-popup__content">
        <header className="project-popup__header">
          <h2 id={titleId}>{name}</h2>
          <button type="button" onClick={() => dialogRef.current.close()}>
            Close
          </button>
        </header>
        {children}
      </div>
    </dialog>
  )
}
