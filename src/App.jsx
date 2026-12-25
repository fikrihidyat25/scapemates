export default function App() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-semibold text-brand-green">Kakhayana</h1>
      <section aria-labelledby="palette-heading" className="mt-8">
        <h2 id="palette-heading" className="text-lg font-semibold">
          Palet warna
        </h2>
        <ul className="mt-3 grid gap-4 sm:grid-cols-3">
          <li className="rounded-lg bg-brand-green p-4 font-mono text-white">#0E6D3F</li>
          <li className="rounded-lg bg-brand-orange p-4 font-mono text-black">#D18434</li>
          <li className="rounded-lg bg-brand-red p-4 font-mono text-black">#FF3131</li>
        </ul>
      </section>
    </main>
  )
}
