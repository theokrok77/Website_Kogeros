import { FeatureList } from '../components/FeatureList.jsx'

const highlights = [
  'Real-time apartment availability overview',
  'Fast reservation quote generation',
  'Modern React + Vite frontend architecture',
]

export function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">Corfu Seaside Apartments</p>
        <h1>Kogeros Booking Platform</h1>
        <p>
          Production-oriented starter for managing apartment listings, availability,
          and online reservation requests.
        </p>
      </section>
      <FeatureList title="Platform highlights" items={highlights} />
    </main>
  )
}
