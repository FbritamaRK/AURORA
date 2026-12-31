import Reveal from '../components/Reveal'
import { faqs } from '../data'
export default function Faq() {
  return <section id="faq" className="wrap !max-w-3xl"><h2 className="text-center text-4xl sm:text-5xl">Before you go</h2><p className="mt-2 text-center text-snow/70">Quick answers to the questions travellers ask first.</p><div className="mt-10 space-y-3">{faqs.map(([q, a]) => <Reveal key={q}><details className="group rounded-2xl border border-snow/10 bg-snow/5 p-5"><summary className="flex cursor-pointer list-none justify-between gap-4 font-semibold">{q}<span className="text-aurora transition group-open:rotate-45">+</span></summary><p className="mt-3 text-snow/70">{a}</p></details></Reveal>)}</div></section>
}
