import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import groupement from '@/assets/groupement.png'
import logo from '@/assets/logo-teledok.png'
import { PageShell } from '@/components/PageShell'
import { VoeuxPopup } from '@/components/VoeuxPopup'
import { Icon } from '@/components/Icon'
import { More } from '@/components/More'
import { Pub } from '@/components/Pub'
import { Uline } from '@/components/Uline'
import { pictos } from '@/data/pictos'
import { getPublications, getValeurs } from '@/lib/content'
import { HERO_VIDEO } from '@/lib/site'
import { VideoToggle } from '@/components/VideoToggle'
import { cx } from '@/lib/cx'
import { pageMetadata } from '@/lib/seo'
import { ROUTES } from '@/lib/site'

// Régénérée au plus toutes les 60 s (une partie des contenus vient du BO).
export const revalidate = 60

export const metadata: Metadata = pageMetadata(
  '/',
  'Teledok : téléconsultation médicale et parcours de soins',
  'Teledok réunit médecins et paramédicaux autour de parcours de soins et de téléconsultation conçus, mis en œuvre et évalués avec rigueur.',
)

// Rayons de l'araignée des valeurs, du logo central vers chaque picto (repère 740 × 700).
const SPOKES = [
  [370, 241, 370, 165],
  [448.4, 293.1, 570.2, 241.9],
  [448.4, 358.9, 570.2, 410.1],
  [370, 411, 370, 487],
  [291.6, 358.9, 169.8, 410.1],
  [291.6, 293.1, 169.8, 241.9],
]

const ETAPES = [
  {
    titre: 'Conception sur mesure du parcours',
    texte: 'Analyse du contexte, rédaction des protocoles, formation des praticiens. Nos médecins s’adaptent aux technologies des clients.',
  },
  {
    titre: 'Mise en œuvre &\u00a0ressources humaines',
    texte: 'Mise à disposition de médecins et de paramédicaux.',
  },
  {
    titre: 'Évaluation systématique',
    texte: 'Évaluation médicale d’abord puis économique, pensée dès la conception, déployée pendant et à la fin du parcours.',
  },
  {
    titre: 'Amélioration itérative &\u00a0recherche',
    texte: 'Les enseignements de chaque opération nourrissent les parcours futurs et la recherche scientifique.',
  },
]

export default async function Page() {
  const [valeurs, publications] = await Promise.all([getValeurs(), getPublications('showOnHome', 3)])
  const hasVideo = HERO_VIDEO.src !== ''

  return (
    <PageShell page="pg-home" overlayHeader>
      {/* Vœux 2027, du 31 décembre au 31 janvier (src/lib/voeux.ts). */}
      <VoeuxPopup />
      <section className={cx('hero', { 'hero--video': hasVideo })} aria-labelledby="hero-t">
        {!hasVideo && <div className="hero-ph" aria-hidden="true"></div>}
        {hasVideo && (
          <video
            className="hero-video"
            src={HERO_VIDEO.src}
            poster={HERO_VIDEO.poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            data-hero-video
          />
        )}
        <div className="hero-veil" aria-hidden="true"></div>
        <div className="blob hero-ring" aria-hidden="true"></div>
        <div className="blob hero-dot" aria-hidden="true"></div>
        {!hasVideo && (
          <div className="hero-note">
            <p className="hero-note-t">Vidéo d’arrière-plan attendue</p>
            <p>Images réelles : téléconsultation en cabine connectée, Médicobus. Boucle muette de 15 à 30 s, sans texte incrusté.</p>
          </div>
        )}
        <div className="wrap hero-pad">
          <div className="hero-txt">
            <p className="hero-in pill pill--light hero-pill">
              <span className="pill__dot" aria-hidden="true"></span>Téléconsultation médicale · Parcours de soins
            </p>
            <h1 id="hero-t" className="hero-in2 hero-h1">
              Une médecine de qualité, partout, <Uline>en toute indépendance.</Uline>
            </h1>
            <p className="hero-in3 hero-lead">
              Teledok réunit des médecins et des paramédicaux autour de parcours de soins conçus, mis en œuvre et évalués avec rigueur, pour
              les patients comme pour les praticiens.
            </p>
            <div className="hero-in3 btns">
              {/* Tant que ce bouton est visible, le bouton flottant « Rejoindre Teledok » est masqué. */}
              <Link className="btn btn-amber" href={ROUTES.medecins} data-hide-float>
                Rejoindre Teledok
              </Link>
              <a className="btn btn-ghost" href="#methode">
                Découvrir notre méthode
              </a>
            </div>
          </div>
        </div>
        <div className="hero-cue">
          <a className="cue" href="#chiffres">
            Découvrir
            <Icon name="chevron" size={22} width={1.6} />
          </a>
        </div>
        {hasVideo && <VideoToggle />}
      </section>

      <section id="chiffres" className="wrap kpis home-kpis" aria-label="Chiffres clés">
        <div className="grid" style={{ '--min': '230px' } as CSSProperties}>
          <div className="kpi kpi--blue rv">
            <div className="kpi-dot" aria-hidden="true"></div>
            <p className="kpi-n">
              +<span data-count data-to="50">
                50
              </span>
            </p>
            <p className="kpi-l">médecins travaillent quotidiennement avec Teledok</p>
          </div>
          <div className="kpi kpi--plain rv">
            <div className="kpi-dot" aria-hidden="true"></div>
            <p className="kpi-n">
              15–
              <span data-count data-from="15" data-to="20">
                20
              </span>
              <small> min</small>
            </p>
            <p className="kpi-l">de temps dédié par téléconsultation pour des soins primaires</p>
            <p className="kpi-n kpi-n--2">
              30–
              <span data-count data-from="30" data-to="40">
                40
              </span>
              <small> min</small>
            </p>
            <p className="kpi-l">de temps dédié en téléconsultation prévention</p>
          </div>
          <div className="kpi rv">
            <div className="kpi-dot" aria-hidden="true"></div>
            <p className="kpi-n">
              <span data-count data-to="100">
                100
              </span>
              <small> %</small>
            </p>
            <p className="kpi-l">des honoraires de consultation reversés au médecin</p>
          </div>
          <div className="kpi rv">
            <div className="kpi-dot" aria-hidden="true"></div>
            <p className="kpi-n kpi-n--txt">Évaluation systématique</p>
            <p className="kpi-l">de chaque parcours de soins</p>
          </div>
        </div>
      </section>

      <section className="bg-cream home-qui" aria-labelledby="qui-t">
        <div className="wrap sec split" style={{ gap: 72 }}>
          <div className="rv ph-w" style={{ flex: '1 1 420px' }}>
            <div
              className="blob floaty"
              aria-hidden="true"
              style={{ left: -36, top: -36, width: 180, height: 180, background: 'var(--amber)' }}
            ></div>
            <div
              className="blob floaty"
              aria-hidden="true"
              style={{ right: -24, bottom: -28, width: 120, height: 120, background: 'var(--soft)', opacity: 0.85 }}
            ></div>
            <Image
              className="photo"
              src={groupement}
              alt="Quatre personnes en réunion de travail autour d’une table, échangeant sur un document."
              sizes="(min-width: 1000px) 560px, 100vw"
              style={{ width: '100%', height: 'auto' }}
            />
            <p className="photo-caption">Élaboration par le Dr Stéphane Illouz (à gauche) d’un parcours de soins</p>
            <p className="photo-credit">© Teledok</p>
          </div>
          <div className="rv" style={{ flex: '1 1 460px' }}>
            <p className="pill eyebrow">Qui sommes-nous</p>
            <h2 id="qui-t" className="h2" style={{ marginBottom: 28 }}>
              Qui est Teledok
            </h2>
            <p style={{ marginBottom: 32, fontSize: 20, lineHeight: '1.7' }}>
              Précurseur des plateformes de médecins destinées aux téléconsultations, Teledok a été créé en 2018 par les docteurs François
              Teboul et Stéphane Illouz. Teledok a pour but de servir la santé dans le cadre de la modernisation de l’accès aux soins à
              travers la mise à disposition de ses médecins pour des opérateurs de télémédecine. Aujourd’hui, Teledok réunit des médecins
              généralistes et spécialistes, ainsi que des professionnels paramédicaux, dédiés à la construction, l’évaluation et la mise à
              disposition de ressources humaines aux projets de télémédecine, avec télérequérants et objets connectés.
            </p>
            <More href={ROUTES.teledok} fg className="">
              En savoir plus sur Teledok
            </More>
          </div>
        </div>
      </section>

      <section className="clip on-blue home-mission" aria-labelledby="mis-t">
        <div
          className="blob"
          aria-hidden="true"
          style={{ right: -120, top: -120, width: 340, height: 340, border: '2px solid rgba(245,179,53,0.6)' }}
        ></div>
        <div className="wrap mission rel rv">
          <figure className="mission-media">
            <Image
              className="mission-photo"
              src="/photos/arnaud.webp"
              width={906}
              height={1076}
              alt="Portrait d’Arnaud Molinié."
              sizes="(min-width: 900px) 340px, 200px"
            />
            <figcaption className="mission-credit">© Candice Nechitch / Capitello Group</figcaption>
          </figure>
          <div className="mission-txt">
            <p className="pill eyebrow">Ce qui nous anime</p>
            <h2 id="mis-t" className="h2 mission-t">
              Notre mission
            </h2>
            <figure className="mission-fig">
              <blockquote className="mission-quote">
                <p>
                  «&nbsp;Les docteurs Stéphane Illouz et François Teboul sont de véritables pionniers qui ont posé les bases de la
                  télémédecine en France. Ce sont deux médecins visionnaires, dotés d’une humanité rare. Je partage entièrement leur vision
                  du soin et de la relation aux patients.
                </p>
                <p>
                  Investir dans de nouveaux outils digitaux et technologiques pour moderniser les dispositifs existants afin de développer
                  des solutions de télémédecine innovantes est un élément clé. Le cœur de métier de Teledok est la médecine et surtout celle
                  “de demain”.&nbsp;»
                </p>
              </blockquote>
              <figcaption className="mission-who">
                <strong>Arnaud Molinié</strong>
                <span>Président-directeur général de Teledok</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section aria-labelledby="val-t">
        {/* Le détail de la valeur sélectionnée s'affiche à gauche de la toile (voir SiteBehaviors). */}
        <div className="wrap sec valeurs">
          <div className="valeurs-head rv">
            <p className="pill eyebrow">Ce qui nous engage</p>
            <h2 id="val-t" className="h2">
              Nos valeurs
            </h2>
          </div>
          <div className="web rv" data-web>
            <svg className="web-lines" width="740" height="700" viewBox="0 0 740 700" fill="none" aria-hidden="true">
              <circle cx="370" cy="326" r="105" stroke="#C6D9E5" strokeWidth="1.2" strokeDasharray="3 7" />
              <circle cx="370" cy="326" r="140" stroke="#DCE7EE" strokeWidth="1.2" strokeDasharray="3 7" />
              {SPOKES.map(([x1, y1, x2, y2], i) => (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C6D9E5" strokeWidth="1.4" strokeDasharray="4 5" />
              ))}
              {SPOKES.map(([x1, y1, x2, y2], i) => (
                <line key={i} className={cx('sp', { on: i === 0 })} pathLength="1" x1={x1} y1={y1} x2={x2} y2={y2} data-spoke />
              ))}
              <circle className="web-orbit" cx="469" cy="227" r="5" />
              <circle className="web-orbit web-orbit2" cx="295.8" cy="400.2" r="3.5" />
            </svg>
            <div className="web-center">
              <span className="web-ring" aria-hidden="true"></span>
              <span className="web-ring web-ring2" aria-hidden="true"></span>
              <Image
                src={logo}
                alt="Teledok"
                width={118}
                height={Math.round((118 * logo.height) / logo.width)}
                style={{ height: 'auto' }}
              />
            </div>
            {valeurs.map((v, i) => (
              <Link key={v.titre} className={cx('node', `n${i + 1}`, { on: i === 0 })} href={`${ROUTES.teledok}#valeurs`} data-node>
                <span className="node-ic">
                  <svg
                    className="pic"
                    viewBox="0 0 120 120"
                    fill="none"
                    stroke="#0D628F"
                    strokeWidth={pictos[i].strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: pictos[i].body }}
                  />
                </span>
                <span className="node-t">{v.titre}</span>
              </Link>
            ))}
          </div>
          <div className="web-panel" aria-live="polite" data-web-panel>
            {valeurs.map((v, i) => (
              <div key={v.titre} className="web-detail" hidden={i !== 0}>
                <span className="web-detail-ic" aria-hidden="true">
                  <svg
                    viewBox="0 0 120 120"
                    width="56"
                    height="56"
                    fill="none"
                    stroke="#0D628F"
                    // Trait épaissi : le picto est affiché deux fois plus petit que sur la toile.
                    strokeWidth={pictos[i].strokeWidth * 1.7}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    dangerouslySetInnerHTML={{ __html: pictos[i].body }}
                  />
                </span>
                <div>
                  <p className="web-detail-t">{v.titre}</p>
                  <p>{v.texte ?? '[Texte explicatif de la valeur : 1 à 2 lignes, à rédiger avec Teledok]'}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="valeurs-more">
            <More href={ROUTES.teledok}>Découvrir Teledok et ses valeurs</More>
          </div>
        </div>
      </section>

      <section id="methode" className="bg-cream clip" aria-labelledby="met-t">
        <div className="blob" aria-hidden="true" style={{ left: -160, top: 80, width: 360, height: 360, background: 'var(--card)' }}></div>
        <div className="wrap sec rel" style={{ paddingBlock: 'clamp(80px, 10vw, 140px)' }} data-steps>
          <div className="rv" style={{ maxWidth: 780, marginBottom: 64 }}>
            <p className="pill eyebrow">Direction médicale et éthique indépendante</p>
            <h2 id="met-t" className="h2" style={{ marginBottom: 24 }}>
              Notre méthode
            </h2>
            <p style={{ fontSize: 'clamp(22px, 2.2vw, 28px)', lineHeight: '1.45' }}>
              De la conception à l’évaluation, chaque parcours est documenté, mesuré et amélioré.
            </p>
          </div>
          <div className="track" aria-hidden="true">
            <div className="track-fill" style={{ width: '25%' }}></div>
          </div>
          <ol className="steps home-steps rv">
            {ETAPES.map((e, i) => (
              <li key={i} className={cx('step', `step--${i + 1}`, { on: i === 0 })}>
                <span className="step-n">{i + 1}</span>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
              </li>
            ))}
          </ol>
          <div className="home-steps-foot">
            <p className="cycle-note">
              <Icon name="cycle" size={34} stroke="var(--soft)" trace />
              Chaque cycle d’évaluation alimente la conception des parcours suivants.
            </p>
            <Link className="btn btn-primary" href={ROUTES.methode}>
              Découvrir notre méthode
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="rec-t">
        <div className="wrap sec home-rec" style={{ paddingBlock: 'clamp(80px, 10vw, 140px)' }}>
          <div className="rv" style={{ flex: '1 1 400px', minWidth: '0' }}>
            <p className="pill t-ink eyebrow">Recherche &amp; publications</p>
            <h2 id="rec-t" className="h2" style={{ marginBottom: 28 }}>
              Contribution à la recherche
            </h2>
            <p style={{ marginBottom: 32, fontSize: 19, lineHeight: '1.7' }}>
              Teledok n’est pas seulement une structure opérationnelle : chaque opération, par ses retours d’expérience et ses données
              agrégées, contribue à la connaissance scientifique, pour apporter sa pierre à l’édifice d’une santé globale.
            </p>
            <ul className="pills" style={{ marginBottom: 36 }}>
              <li className="pill pill--light">Rapports épidémiologiques</li>
              <li className="pill pill--light">Publications scientifiques</li>
              <li className="pill pill--light">Thèses</li>
            </ul>
            <More href={ROUTES.recherche}>Consulter l’ensemble des travaux</More>
          </div>
          <ul className="pubs rv" style={{ flex: '1 1 520px', minWidth: '0' }}>
            {publications.map((pub) => (
              <Pub key={pub.id} pub={pub} meta />
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream" aria-label="Orientation">
        <div className="wrap home-orient">
          <div className="grid" style={{ '--min': '320px', gap: 24 } as CSSProperties}>
            <div className="cta cta--blue on-blue rv home-cta">
              <div
                className="blob"
                aria-hidden="true"
                style={{ right: -70, bottom: -70, width: 240, height: 240, background: 'var(--amber)', opacity: 0.9 }}
              ></div>
              <div
                className="blob blob--dot"
                aria-hidden="true"
                style={{ right: 150, bottom: 120, width: 18, height: 18, background: 'var(--soft)' }}
              ></div>
              <Icon name="stethoscope" size={48} width={1.6} stroke="#fff" trace />
              <h2 className="h2 home-cta-t">Vous êtes médecin ?</h2>
              <p>Exercer la télémédecine sans renoncer à la qualité du soin ni à votre indépendance.</p>
              <Link className="btn btn-amber" href={ROUTES.medecins}>
                Rejoindre Teledok
              </Link>
            </div>
            <div className="cta rv home-cta">
              <div
                className="blob"
                aria-hidden="true"
                style={{ right: -60, top: -60, width: 200, height: 200, background: 'var(--card)' }}
              ></div>
              <div
                className="blob blob--dot"
                aria-hidden="true"
                style={{ right: 70, top: 120, width: 26, height: 26, background: 'var(--soft)' }}
              ></div>
              <Icon name="organisation" size={48} width={1.6} stroke="var(--blue)" trace />
              <h2 className="h2 home-cta-t">Vous êtes une organisation ?</h2>
              <p>Déployer des parcours de téléconsultation rigoureux et évalués, au service de vos publics.</p>
              <Link className="btn btn-primary" href={ROUTES.partenaires}>
                Construisons votre projet
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
