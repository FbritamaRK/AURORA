import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Photo from '../components/Photo'
import { wa } from '../data'
const cards = [['lofoten','4','Arctic destinations','Reykjavik, Tromsø, Rovaniemi and Abisko.'],['about','5','Tour packages','Four to nine days, from Rp 31.900.000.'],['lake','Sep–Mar','Aurora season','Long, dark Arctic nights.'],['burst','1:1','Personal planning','Your dates, your group and your budget.']]

export default function AboutUs() {
  const ref = useRef()
  useGSAP(() => {
    const mm = gsap.matchMedia()
    const deal = { yPercent: 130, xPercent: i => i % 2 ? 60 : -60, rotateY: i => i % 2 ? -80 : 80, rotateZ: i => i % 2 ? 24 : -24, skewY: i => i % 2 ? -8 : 8, opacity: 0, transformPerspective: 1100, stagger: .55, duration: 1, ease: 'power3.out' }
    mm.add('(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ scrollTrigger: { trigger: '.deal', start: 'top top', end: '+=180%', pin: true, scrub: 1 } })
        .from('.dealt', deal).fromTo('.light', { opacity: 0, scale: .4 }, { opacity: .7, scale: 1.1, duration: 2.6 }, 0).to({}, { duration: .4 })
    })
    mm.add('((max-width: 1023px) or (max-height: 639px)) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.dealt').forEach(el => gsap.from(el, { y: 80, rotateX: -40, opacity: 0, transformPerspective: 900, scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 65%', scrub: true } }))
    })
    mm.add('(prefers-reduced-motion: no-preference)', () => {
    })
  }, { scope: ref })
  return (
    <section id="about" ref={ref} ><div className="wrap !max-w-7xl">
      <div className="deal relative flex flex-col justify-center lg:min-h-svh lg:pt-16">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end"><h2 className="text-5xl sm:text-7xl">About AURORA</h2><p className="text-lg text-snow/75">We plan Northern Lights journeys from Indonesia to Northern Europe. From choosing a destination to packing for the cold, we keep every step clear so you can focus on the sky.</p></div>
        <div className="relative mt-8">
          <div aria-hidden="true" className="light absolute inset-0 rounded-full bg-[radial-gradient(closest-side,#6EE7B7,#8DD8F5_40%,#A78BFA_65%,transparent)] blur-3xl opacity-30"/>
          <div className="relative grid gap-3 sm:grid-cols-2">{cards.map(([img, big, label, text]) => (
            <article key={label} className="dealt relative h-60 overflow-hidden rounded-lg border border-snow/15 bg-arctic lg:h-[29svh]">
              <Photo name={img} alt={label} className="!absolute inset-0"/><div className="absolute inset-0 bg-linear-to-r from-navy via-navy/70 to-transparent"/>
              <div className="relative flex h-full flex-col justify-between p-6"><p className="font-serif text-6xl text-aurora">{big}</p><div><h3 className="text-3xl">{label}</h3><p className="max-w-sm text-sm text-snow/75">{text}</p></div></div>
            </article>))}
          </div>
        </div>
      </div>

    </div></section>
  )
}
