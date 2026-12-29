import { useState } from 'react'
import provinces from './assets/provinces.json'

export default function ContactMap({ office }) {
  const [selected, setSelected] = useState('')
  const [hovered, setHovered] = useState('')
  const region = provinces.find(({ name }) => name === selected)
  const scale = region ? Math.min(8, 640 / region.width, 240 / region.height) : 1
  const x = region ? 500 - scale * (region.left + region.width / 2) : 0
  const y = region ? 190 - scale * (region.top + region.height / 2) : 0
  const label = hovered || selected || 'Indonesia'
  const { latitude, longitude } = office.coordinates ?? {}
  const hasPin = Number.isFinite(latitude) && Number.isFinite(longitude)
  // Match the longitude and latitude grid used by provinces.json.
  const pinX = (longitude - 94) * 20
  const pinY = (7 - latitude) * 20

  function selectRegion(name) {
    setHovered('')
    setSelected(name)
  }

  return (
    <div className="mt-10 overflow-hidden rounded-2xl bg-brand-green text-white">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-8">
        <h3 className="font-serif text-2xl" aria-live="polite">{label}</h3>
        <select
          aria-label="Pilih provinsi"
          className="min-h-11 max-w-full cursor-pointer rounded-lg border border-white/50 bg-brand-green px-3 text-sm"
          value={selected}
          onChange={(event) => selectRegion(event.target.value)}
        >
          <option value="">Semua provinsi</option>
          {provinces.map(({ name }) => <option key={name}>{name}</option>)}
        </select>
      </div>
      <svg
        viewBox="0 0 1000 380"
        aria-hidden="true"
        className="my-4 w-full overflow-hidden"
        onPointerLeave={() => setHovered('')}
      >
        <g style={{ transform: `translate(${x}px, ${y}px) scale(${scale})` }} className="motion-safe:transition-transform motion-safe:duration-700">
          {provinces.map(({ name, path }) => (
            <path
              key={name}
              d={path}
              fillRule="evenodd"
              strokeWidth="0.8"
              vectorEffect="non-scaling-stroke"
              className={`cursor-pointer stroke-white/80 motion-safe:transition-colors ${label === name ? 'fill-brand-orange' : 'fill-white/20'}`}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setHovered(name)
              }}
              onPointerLeave={() => setHovered('')}
              onClick={() => selectRegion(name === selected ? '' : name)}
            />
          ))}
        </g>
        {hasPin && (
          <g
            className="pointer-events-none motion-safe:transition-transform motion-safe:duration-700"
            style={{ transform: `translate(${x + pinX * scale}px, ${y + pinY * scale}px)` }}
          >
            <circle r="11" fill="white" />
            <circle r="7" className="fill-brand-red" />
          </g>
        )}
      </svg>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/25 px-5 py-3 text-sm sm:px-8">
        <a href="/provinces-license.txt" className="text-xs underline underline-offset-4">Data peta · Laravel Nusa</a>
        {hasPin && !office.mapsUrl && (
          <a
            className="underline underline-offset-4"
            href={`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`}
          >
            Lokasi kantor ↗
          </a>
        )}
        {selected ? (
          <button type="button" className="min-h-11 cursor-pointer underline underline-offset-4" onClick={() => selectRegion('')}>
            Lihat seluruh Indonesia
          </button>
        ) : (
          <p className="py-3">Pilih provinsi untuk memperbesar</p>
        )}
      </div>
    </div>
  )
}
