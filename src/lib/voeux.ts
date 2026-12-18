/**
 * Vidéo de vœux 2027 du groupe Capitello (public/voeux/voeux-2027.mp4, 20 s,
 * 1526 × 1080), en pop-up sur l'accueil du 31 décembre 2026 à 0 h au 31 janvier
 * 2027 inclus (heure de Paris), une fois par visite : src/components/VoeuxPopup.tsx.
 * Même vidéo sur capitello.fr et doxamed.com.
 *
 * Passé VOEUX_UNTIL, plus rien ne s'affiche. Pour retirer ensuite le code : ce
 * fichier, VoeuxPopup.tsx, public/voeux, les règles `.voeux-*` de
 * src/styles/site.css et la mention de VoeuxPopup dans src/app/(site)/page.tsx.
 */
export const VOEUX_TITLE = 'Meilleurs vœux 2027'
export const VOEUX_VIDEO = '/voeux/voeux-2027.mp4'
export const VOEUX_POSTER = '/voeux/voeux-2027.jpg'

export const VOEUX_FROM = new Date('2026-12-31T00:00:00+01:00')
export const VOEUX_UNTIL = new Date('2027-02-01T00:00:00+01:00')

export function isVoeuxOnline(now: Date = new Date()): boolean {
  return now >= VOEUX_FROM && now < VOEUX_UNTIL
}
