'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { isVoeuxOnline, VOEUX_POSTER, VOEUX_TITLE, VOEUX_VIDEO } from '@/lib/voeux'

/** Une fois par visite (sessionStorage, pas un cookie). */
const SEEN_KEY = 'teledok_voeux_2027_seen'

function seenThisVisit(): boolean {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1'
  } catch {
    return false
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1')
  } catch {
    // Stockage indisponible : au pire, la pop-up revient au prochain passage sur l'accueil.
  }
}

/**
 * Pop-up des vœux 2027 sur l'accueil, aux dates de src/lib/voeux.ts — vérifiées dans le navigateur,
 * à l'heure exacte, quel que soit le cache de la page. Habillage du bandeau cookies (carte blanche,
 * liseré ambre). La vidéo démarre sans le son (les navigateurs bloquent la lecture automatique avec
 * le son), avec un bouton « Activer le son ».
 */
export function VoeuxPopup() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!isVoeuxOnline() || seenThisVisit()) return
    markSeen()
    setOpen(true)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  return open ? <VoeuxDialog onClose={close} /> : null
}

function VoeuxDialog({ onClose }: { onClose: () => void }) {
  const video = useRef<HTMLVideoElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = 'hidden'
    panel.current?.focus()
    // `muted` posé ici : l'attribut React seul ne suffit pas à autoriser la lecture automatique.
    const v = video.current
    if (v) {
      v.muted = true
      v.play().catch(() => {
        // Lecture automatique refusée (économie d'énergie…) : la vidéo attend un clic sur lecture.
      })
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      root.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const unmute = () => {
    const v = video.current
    if (!v) return
    v.muted = false
    if (v.volume === 0) v.volume = 1
    if (v.ended || v.paused) {
      v.currentTime = 0
      void v.play()
    }
  }

  return (
    <div
      className="voeux"
      role="dialog"
      aria-modal="true"
      aria-labelledby="voeux-t"
      // Un clic à côté de la fenêtre la ferme.
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="voeux-panel" ref={panel} tabIndex={-1}>
        <div className="voeux-hd">
          <h2 className="voeux-t" id="voeux-t">
            {VOEUX_TITLE}
          </h2>
          <button type="button" className="voeux-close" aria-label="Fermer" onClick={onClose}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="voeux-media">
          <video
            ref={video}
            className="voeux-video"
            src={VOEUX_VIDEO}
            poster={VOEUX_POSTER}
            controls
            playsInline
            muted
            preload="auto"
            width={1526}
            height={1080}
            onVolumeChange={(e) => setMuted(e.currentTarget.muted || e.currentTarget.volume === 0)}
          />
          {muted && (
            <button type="button" className="btn btn-amber voeux-sound" onClick={unmute}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 9v6h4l5 4V5L8 9H4z" />
                <path className="voeux-waves" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />
              </svg>
              Activer le son
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
