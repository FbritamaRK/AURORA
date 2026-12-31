// Isi hanya dengan ulasan pelanggan asli: { name, rating, text }
const reviews = []
export default function Testimonials() {
  return (
    <section className="wrap text-center"><h2 className="text-4xl">Traveller stories</h2>
      {reviews.length === 0 && <p className="mt-6 text-snow/70">Reviews from our travellers will appear here.</p>}
      <div className="mt-10 grid gap-6 md:grid-cols-3">{reviews.map(r => <blockquote key={r.name}>“{r.text}”<footer className="mt-3 text-aurora">{r.name}, {r.rating}/5</footer></blockquote>)}</div>
    </section>
  )
}
