import Art from './Art'
const steps = [['Consult','Tell us your dates, group and budget.'],['Plan','Receive an itinerary and price offer.'],['Prepare','Confirm, then get visa and packing guidance.'],['Explore','Travel north and chase the lights.']]
export default function Journey() {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <h3 className="text-center text-4xl sm:text-5xl">How your journey works</h3>
      <p className="mb-6 mt-1 text-center text-sm text-snow/70">From your first message to your first aurora, in four steps.</p>
      <ol className="grid grid-cols-2 gap-3 md:grid-cols-4">{steps.map(([t, d], i) => (
        <li key={t} className="group border border-snow/10 bg-snow/5 p-2 transition hover:-translate-y-1 hover:border-aurora">
          <div className="relative"><div className="h-[18svh] overflow-hidden md:h-[26svh]"><Art n={i}/></div><span className="absolute bottom-0 right-0 grid size-10 place-items-center bg-aurora font-serif text-2xl text-navy">{i + 1}</span></div>
          <h4 className="mt-3 px-1 text-2xl">{t}</h4><p className="px-1 pb-2 text-xs text-snow/70">{d}</p>
        </li>))}</ol>
    </div>
  )
}
