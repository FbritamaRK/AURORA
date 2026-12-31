import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Photo from '../components/Photo'
import { ArrowUpRight } from 'lucide-react'
import { destinations, extra, facts, wa } from '../data'
export default function Destinations() {
  const ref = useRef()
  useGSAP(() => {
    gsap.matchMedia().add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray('.stack')
      cards.slice(0, -1).forEach((c, i) => gsap.to(c.firstElementChild, { scale: .86, rotateZ: i % 2 ? 6 : -6, rotateX: 18, yPercent: -4, filter: 'brightness(.35)', ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 15%', scrub: true } }))
    })
  }, { scope: ref })
  return (
    <section id="destinations" ref={ref} className="wrap !max-w-7xl">
      <h2 className="text-4xl sm:text-6xl">Featured destinations</h2><p className="mt-4 text-snow/70">Four places, four different Arctic nights.</p>
      <div className="mt-12 space-y-10 [perspective:1200px]">
        {destinations.map(([name, country, desc, img], n) => (
          <div key={name} className="stack md:sticky" style={{ top: `${90 + n * 18}px` }}>
            <article className="group relative h-[78svh] min-h-[34rem] origin-top overflow-hidden rounded-3xl border border-snow/10">
              <Photo name={img} alt={`Aurora di ${name}`} parallax className="!absolute inset-0 transition duration-1000 group-hover:scale-105"/>
              <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/20 to-transparent"/>
              <div className="absolute inset-x-5 top-5 flex justify-between text-xs"><span className="rounded-full bg-navy/50 px-4 py-2 backdrop-blur-xl">{extra[name].pos}</span><span className="rounded-full bg-navy/50 px-4 py-2 backdrop-blur-xl">0{n + 1} / 04</span></div>
              <div className="absolute inset-x-5 bottom-5 grid items-end gap-4 lg:grid-cols-[1fr_26rem] lg:inset-x-8 lg:bottom-8">
                <div><p className="text-sm font-semibold uppercase tracking-[.3em] text-aurora">{country}</p><h3 className="text-5xl sm:text-8xl">{name}</h3></div>
                <div className="rounded-2xl border border-snow/15 bg-navy/45 p-6 backdrop-blur-2xl">
                  <p className="text-sm text-snow/85">{desc} {extra[name].tags.join(' · ')}.</p>
                  <dl className="my-5 grid grid-cols-3 gap-2 border-y border-snow/15 py-4">{['Season','Winter temp','Suggested'].map((l, i) => <div key={l}><dt className="text-[11px] text-snow/55">{l}</dt><dd className="text-sm font-semibold">{facts[name][i]}</dd></div>)}</dl>
                  <a href={wa(`Halo AURORA, saya tertarik ke ${name}.`)} className="btn btn-main flex items-center justify-between">Explore {name}<ArrowUpRight size={18}/></a>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}
