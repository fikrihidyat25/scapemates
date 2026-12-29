import { useEffect, useRef, useState } from 'react'
import logo from './assets/scape-mates-logo.png'
import CursorTrail from './CursorTrail.jsx'
import ContactMap from './ContactMap.jsx'

const container = 'mx-auto w-full max-w-7xl px-[clamp(1rem,5vw,3rem)]'
const heading = 'font-serif text-[clamp(2rem,5vw,3.75rem)] leading-tight tracking-tight text-balance'
const bodyCopy = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
const shortCopy = 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'

const navigation = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Koleksi', href: '#koleksi' },
  { label: 'Artikel', href: '#artikel' },
  { label: 'Kontak & Alamat', href: '#kontak' },
]

const contact = {
  whatsapp: '', // Nomor dengan kode negara, misalnya 62 untuk Indonesia.
  email: '',
  address: 'Kota Padang, Sumatera Barat, Indonesia',
  mapsUrl: 'https://maps.app.goo.gl/FMZyKV3PWnpKCaYH8',
  coordinates: { latitude: -0.948041, longitude: 100.3630901 },
}

function ContactSection() {
  const phone = contact.whatsapp.replace(/\D/g, '')
  const linkStyle = 'underline underline-offset-4 hover:text-brand-green'

  return (
    <section id="kontak" aria-labelledby="contact-title" className={`${container} py-14 lg:py-20`}>
      <h2 id="contact-title" className={`${heading} text-brand-green`}>Kontak &amp; Alamat</h2>
      <address className="mt-8 border-t border-stone-200 pt-8 not-italic">
        <dl className="grid gap-7 wrap-anywhere sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr]">
          <div>
            <dt className="mb-2 font-semibold text-brand-green">WhatsApp</dt>
            <dd>
              {phone ? (
                <a className={linkStyle} href={`https://wa.me/${phone}`}>{contact.whatsapp}</a>
              ) : '+62 8xx xxxx xxxx'}
            </dd>
          </div>
          <div>
            <dt className="mb-2 font-semibold text-brand-green">Email</dt>
            <dd>
              {contact.email ? (
                <a className={linkStyle} href={`mailto:${contact.email}`}>{contact.email}</a>
              ) : 'lorem@example.com'}
            </dd>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <dt className="mb-2 font-semibold text-brand-green">Lokasi</dt>
            <dd>
              <p className="whitespace-pre-line">{contact.address || 'Jl. Lorem Ipsum No. XX, Dolor Sit Amet, Indonesia'}</p>
              {contact.mapsUrl && (
                <a className={`mt-3 inline-block ${linkStyle}`} href={contact.mapsUrl}>Buka di Google Maps</a>
              )}
            </dd>
          </div>
        </dl>
      </address>
      <ContactMap office={contact} />
    </section>
  )
}

const mediaStories = [
  { title: 'Duis aute irure', surface: 'bg-brand-green/15' },
  { title: 'Excepteur sint', surface: 'bg-brand-orange/25' },
]

const collectionPages = [
  [
    { title: 'Lorem ipsum', surface: 'bg-brand-orange/25' },
    { title: 'Dolor sit amet', surface: 'bg-brand-green/15' },
    { title: 'Consectetur elit', surface: 'bg-brand-red/10' },
  ],
  [
    { title: 'Sed do eiusmod', surface: 'bg-brand-green/15' },
    { title: 'Tempor incididunt', surface: 'bg-brand-red/10' },
    { title: 'Magna aliqua', surface: 'bg-brand-orange/25' },
  ],
]

function BrandMark() {
  return (
    <span className="brand-mark relative block size-11 shrink-0" aria-hidden="true">
      {['top', 'left', 'right'].map((part) => (
        <span key={part} className={`brand-${part} absolute inset-0 overflow-hidden`}>
          <img src={logo} alt="" width={1600} height={1600}
            className="absolute -top-9 -left-[3.125rem] w-36 max-w-none" />
        </span>
      ))}
    </span>
  )
}

function LogoIntro() {
  const [visible, setVisible] = useState(
    () => window.matchMedia('(prefers-reduced-motion: no-preference)').matches,
  )

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      className="logo-intro fixed inset-0 z-30 grid place-items-center bg-brand-paper motion-reduce:hidden"
      onClick={() => setVisible(false)}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setVisible(false)
      }}
    >
      <BrandMark />
    </div>
  )
}

function BrandLink({ onClick }) {
  return (
    <a href="#beranda" onClick={onClick} className="inline-flex items-center gap-2 font-semibold tracking-tight sm:gap-3">
      <BrandMark />
      <span>Scape Mates</span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButton = useRef(null)

  useEffect(() => {
    function updateHeader() {
      setScrolled(window.scrollY > 24)
    }

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  function handleEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      menuButton.current?.focus()
    }
  }

  return (
    <header
      className={`glass-nav sticky top-0 z-10 ${scrolled ? 'is-floating' : ''}`}
      onKeyDown={handleEscape}
    >
      <div className={`${container} flex min-h-18 items-center justify-between gap-2`}>
        <BrandLink onClick={() => setMenuOpen(false)} />
        <button
          ref={menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
          className="min-h-11 shrink-0 cursor-pointer border border-stone-300 px-3 text-sm font-semibold md:hidden"
        >
          {menuOpen ? 'Tutup' : 'Menu'}
        </button>
        <nav
          id="main-nav"
          aria-label="Navigasi utama"
          className={`${menuOpen ? 'block' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain rounded-b-2xl border-y border-stone-200 bg-brand-paper/95 px-[5vw] backdrop-blur-xl md:static md:block md:max-h-none md:overflow-visible md:border-0 md:bg-transparent md:px-0 md:backdrop-blur-none`}
        >
          <ul className="flex flex-col py-2 md:flex-row md:items-center md:gap-5 md:py-0 lg:gap-8">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center text-sm font-medium hover:text-brand-green hover:underline hover:underline-offset-4 motion-safe:transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

function MediaPlaceholder({ className }) {
  return <div aria-hidden="true" className={className} />
}

const programs = ['Pendidikan', 'Pelatihan', 'Kewirausahaan']

function ProgramExplorer() {
  const [active, setActive] = useState(0)

  return (
    <div className="programs grid items-center gap-6 py-8 md:grid-cols-2" data-program={active}>
      <div aria-hidden="true" className="program-motion">
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} style={{ '--step': index }} />
        ))}
      </div>
      <div className="text-center md:text-left">
        {programs.map((name, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === active}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setActive(index)
            }}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            className="block w-full cursor-pointer py-3 text-[clamp(1.75rem,4vw,3.5rem)] leading-tight tracking-tight text-stone-800 aria-pressed:text-brand-green md:text-left"
          >
            {name}
          </button>
        ))}
        <p lang="la" className="mt-5 max-w-prose text-stone-700">
          {[bodyCopy, shortCopy, 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'][active]}
        </p>
      </div>
    </div>
  )
}

function Collection() {
  const [page, setPage] = useState(0)
  const dragStart = useRef(null)
  const lastPage = collectionPages.length - 1

  function finishDrag(event) {
    if (dragStart.current === null) return
    const distance = dragStart.current - event.clientX
    dragStart.current = null
    if (Math.abs(distance) < 45) return
    setPage(Math.max(0, Math.min(lastPage, page + Math.sign(distance))))
  }
  const controlClass = 'grid size-11 cursor-pointer place-items-center rounded-full border border-brand-green text-xl text-brand-green motion-safe:transition-colors enabled:hover:bg-brand-green enabled:hover:text-white disabled:cursor-default disabled:opacity-40'

  return (
    <section id="koleksi" aria-labelledby="collection-title" className="bg-brand-paper py-16 lg:py-24">
      <div className={container}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <h2 id="collection-title" lang="la" className={`${heading} text-brand-green`}>Amet consectetur.</h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Halaman koleksi sebelumnya"
              aria-controls="collection-items"
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
              className={controlClass}
            >
              <span aria-hidden="true">←</span>
            </button>
            <p className="min-w-12 text-center text-sm tabular-nums" aria-live="polite">
              <span className="sr-only">Halaman </span>{page + 1} / {collectionPages.length}
            </p>
            <button
              type="button"
              aria-label="Halaman koleksi berikutnya"
              aria-controls="collection-items"
              disabled={page === lastPage}
              onClick={() => setPage(page + 1)}
              className={controlClass}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
        <ul
          id="collection-items"
          className="grid cursor-grab touch-pan-y gap-5 select-none active:cursor-grabbing sm:grid-cols-3"
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0 || event.target.closest('a')) return
            dragStart.current = event.clientX
            event.currentTarget.setPointerCapture(event.pointerId)
          }}
          onPointerCancel={() => { dragStart.current = null }}
          onPointerUp={finishDrag}
        >
          {collectionPages[page].map(({ title, surface }, index) => (
            <li key={title} className="collection-item border-b border-stone-300 pb-4">
              <div className={`collection-cover aspect-[4/3] sm:aspect-[4/5] ${surface}`}>
                <ActivityImage index={page * collectionPages[0].length + index} />
              </div>
              <h3 lang="la" className="mt-4 font-serif text-2xl">
                <a href={`#kegiatan-${page * collectionPages[0].length + index + 1}`} className="hover:underline">{title} ↗</a>
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const orbitImages = Object.values(import.meta.glob(
  './assets/orbit/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' },
))

const orbitSurfaces = [
  'bg-brand-green/20', 'bg-brand-orange/50', 'bg-white', 'bg-brand-red/25',
  'bg-brand-green', 'bg-white', 'bg-brand-orange', 'bg-brand-green/25',
  'bg-white', 'bg-brand-red/35',
]

const activities = [
  ...collectionPages.flat(),
  ...mediaStories,
  { title: 'Adipiscing elit' },
  { title: 'Ut enim ad minim veniam' },
]

function ActivityImage({ index }) {
  const image = orbitImages[index] || (orbitSurfaces[index] === 'bg-white' ? logo : null)
  return image ? <img src={image} alt="" draggable={false} className="size-full object-cover" /> : null
}

function ActivityDetail() {
  const dialog = useRef(null)
  const [index, setIndex] = useState(-1)

  useEffect(() => {
    function syncDetail() {
      const match = location.hash.match(/^#kegiatan-(\d+)$/)
      const selected = match ? Number(match[1]) - 1 : -1
      if (activities[selected]) {
        setIndex(selected)
        dialog.current.showModal()
        dialog.current.scrollTop = 0
      } else {
        dialog.current.close()
      }
    }

    syncDetail()
    window.addEventListener('hashchange', syncDetail)
    return () => window.removeEventListener('hashchange', syncDetail)
  }, [])

  function closeDetail() {
    history.replaceState(history.state, '', location.pathname + location.search)
    dialog.current.close()
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="activity-title"
      className="activity-detail fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-brand-paper text-stone-900"
      onCancel={closeDetail}
    >
      <div className={`${container} py-6`}>
        <button type="button" className="min-h-11 cursor-pointer text-brand-green hover:underline" onClick={closeDetail}>
          ← Kembali
        </button>
        {activities[index] && (
          <article className="py-10">
            <h2 id="activity-title" lang="la" className={`${heading} mb-10 text-center text-brand-green`}>
              {activities[index].title}
            </h2>
            <div className={`aspect-video ${orbitSurfaces[index]}`}><ActivityImage index={index} /></div>
            <p lang="la" className="mx-auto mt-8 max-w-prose text-lg leading-relaxed">{bodyCopy} {shortCopy}</p>
          </article>
        )}
      </div>
    </dialog>
  )
}

function OrbitHero() {
  const orbitRef = useRef(null)

  function shiftOrbit(event) {
    if (event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    orbitRef.current.style.setProperty('--drift', `${x * 2}cqw ${y * 2}cqh`)
  }

  return (
    <section aria-labelledby="hero-title" className="hero relative isolate bg-brand-paper text-brand-green">
      <CursorTrail />
      <div
        className="orbit-stage mx-auto grid place-items-center"
        onPointerMove={shiftOrbit}
        onPointerLeave={() => orbitRef.current.style.removeProperty('--drift')}
      >
        <div ref={orbitRef} className="orbit">
          {orbitSurfaces.map((surface, index) => (
            <a
              key={index}
              href={`#kegiatan-${index + 1}`}
              aria-label={`Lihat kegiatan ${activities[index].title}`}
              className="orbit-photo"
              style={{ '--index': index }}
            >
              <div className={`size-full ${surface}`}>
                <ActivityImage index={index} />
                <span className="orbit-caption">{activities[index].title}</span>
              </div>
            </a>
          ))}
        </div>
        <div className="relative text-center">
          <h1 id="hero-title" className="font-bold leading-[0.93] tracking-[-0.075em]">
            Scape <em className="font-serif font-normal tracking-[-0.065em]">Mates</em>
          </h1>
          <p className="mt-4 text-sm font-medium text-stone-700 sm:text-base">
            Pendidikan, pelatihan &amp; kewirausahaan
          </p>
        </div>
      </div>
      <div className={`${container} pb-5 text-sm font-medium`}>
        <a className="inline-flex min-h-11 items-center gap-3 hover:underline" href="#tentang">
          Tentang kami <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div id="beranda" className="wrap-anywhere bg-white text-stone-900">
      <LogoIntro />
      <ActivityDetail />
      <a
        href="#konten"
        className="sr-only z-20 bg-white px-4 py-3 text-brand-green focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Lewati ke konten
      </a>
      <Header />

      <main id="konten">
        <OrbitHero />

        <section id="tentang" aria-labelledby="about-title" className="bg-white">
          <div className={`${container} reveal grid gap-6 py-12 md:grid-cols-2 md:items-center lg:gap-16 lg:py-16`}>
            <h2 id="about-title" lang="la" className={`${heading} text-brand-green`}>Adipiscing elit.</h2>
            <p lang="la" className="max-w-prose text-base leading-relaxed text-stone-700 sm:text-lg">
              {bodyCopy} {shortCopy}
            </p>
          </div>
        </section>

        <div className={`${container} space-y-10 py-14 lg:space-y-14 lg:py-20`}>
          <ProgramExplorer />
          <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
            {mediaStories.map(({ title, surface }) => (
              <figure key={title} className="reveal">
                <MediaPlaceholder className={`aspect-video ${surface}`} />
                <figcaption lang="la" className="mt-4 font-serif text-2xl text-brand-green sm:text-3xl">
                  {title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <Collection />

        <article id="artikel" aria-labelledby="article-title" className={`${container} grid gap-8 py-16 md:grid-cols-2 md:items-center lg:gap-16 lg:py-24`}>
          <MediaPlaceholder className="media-reveal aspect-[5/4] bg-brand-orange/20" />
          <div lang="la" className="reveal">
            <h2 id="article-title" className={`${heading} text-brand-green`}>Ut enim ad minim veniam.</h2>
            <p className="mt-6 max-w-prose leading-relaxed text-stone-700">{shortCopy}</p>
            <p className="mt-4 max-w-prose leading-relaxed text-stone-700">{bodyCopy}</p>
          </div>
        </article>

        <section aria-labelledby="closing-title" className="bg-brand-green text-white">
          <div className={`${container} grid gap-8 py-12 md:grid-cols-2 md:items-center lg:gap-16 lg:py-16`}>
            <div className="reveal">
              <h2 id="closing-title" lang="la" className={heading}>Magna aliqua.</h2>
              <p lang="la" className="mt-5 max-w-md leading-relaxed text-white/90">{shortCopy}</p>
              <a href="#koleksi" className="mt-7 inline-flex min-h-12 items-center gap-5 border border-white px-5 text-sm font-semibold motion-safe:transition-colors hover:bg-white hover:text-brand-green">
                Lihat koleksi <span aria-hidden="true">↑</span>
              </a>
            </div>
            <div className="closing-motion grid aspect-video place-items-center" aria-hidden="true">
              <span>Scape Mates</span>
            </div>
          </div>
        </section>
        <ContactSection />
      </main>

      <footer className="bg-brand-paper">
        <div aria-hidden="true" className="reveal pt-10 text-center text-[16vw] leading-none font-bold tracking-[-0.08em] text-brand-green">
          Scape <em className="font-serif font-normal">Mates</em>
        </div>
        <div className={`${container} grid gap-6 py-10 md:grid-cols-2 md:gap-12`}>
          <div>
            <BrandLink />
            <p lang="la" className="mt-4 max-w-sm text-sm leading-relaxed text-stone-700">{bodyCopy}</p>
          </div>
          <nav aria-label="Navigasi footer" className="md:justify-self-end">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 sm:gap-x-10">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="inline-flex min-h-11 items-center text-sm font-medium hover:text-brand-green hover:underline hover:underline-offset-4">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  )
}
