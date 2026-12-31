import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Photo from '../components/Photo'
const text = 'AURORA arranges Northern Lights journeys across Northern Europe: where to stay, when to head out, and what to do while waiting for the sky to light up.'
const shots = [['tromso','Tromsø, 69.65° N','left-0 top-0 w-3/5 -rotate-6',-60],['about','Glass igloos','right-0 top-24 w-1/2 rotate-6',-160],['abisko','Abisko, 68.35° N','left-1/5 bottom-0 w-3/5 rotate-2',-260]]
export default function About() {
  const ref = useRef()
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const scrollTrigger = { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 1 }
      gsap.fromTo('.big1', { xPercent: 0 }, { xPercent: -35, ease: 'none', scrollTrigger })
      gsap.fromTo('.big2', { xPercent: -35 }, { xPercent: 0, ease: 'none', scrollTrigger })
      gsap.utils.toArray('.card').forEach(el => gsap.fromTo(el, { y: -Number(el.dataset.speed) }, { y: Number(el.dataset.speed) / 2, ease: 'none', scrollTrigger }))
      gsap.from('.word', { opacity: .12, stagger: .05, scrollTrigger: { trigger: '.lead', start: 'top 85%', end: 'bottom 45%', scrub: true } })
    })
  }, { scope: ref })
  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-10 whitespace-nowrap font-serif text-[13vw] leading-none"><p className="big1 outline-text">STEP INTO THE ARCTIC NIGHT</p><p className="big2 mt-[30vw] text-snow/5">CHASE THE NORTHERN LIGHTS</p></div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pt-[10vw] lg:grid-cols-2">
        <div>
          <h2 className="text-4xl sm:text-6xl">Step into the <em className="bg-linear-to-r from-aurora to-violet bg-clip-text text-transparent">Arctic night</em></h2>
          <p className="lead mt-8 text-2xl leading-relaxed">{text.split(' ').map((w, i) => <span key={i} className="word">{w} </span>)}</p>
          <dl className="mt-10 grid grid-cols-3 border-y border-snow/15 py-5">{[['4','destinations'],['3','tour packages'],['Sep–Mar','aurora season']].map(([n, l]) => <div key={l} className="flex flex-col-reverse"><dt className="text-sm text-snow/60">{l}</dt><dd className="font-serif text-3xl text-aurora">{n}</dd></div>)}</dl>
        </div>
        <div className="relative h-[36rem]">{shots.map(([img, label, pos, speed]) => <figure key={img} data-speed={speed / 2} className={`card absolute rounded-[20px] border border-snow/20 bg-snow/10 p-2 shadow-2xl backdrop-blur ${pos}`}><Photo name={img} alt={label} className="aspect-4/5 rounded-2xl"/><figcaption className="px-2 py-2 text-xs">{label}</figcaption></figure>)}</div>
      </div>
    </section>
  )
}
