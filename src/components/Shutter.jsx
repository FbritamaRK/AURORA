import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
// Transisi antar section: bilah aurora yang terbuka bergantian mengikuti scroll
export default function Shutter() {
  const ref = useRef()
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: .6 } })
        .fromTo('.bar', { scaleY: 0 }, { scaleY: 1, stagger: { each: .06, from: 'center' }, ease: 'power2.out' })
        .to('.bar', { scaleY: 0, transformOrigin: 'top', stagger: { each: .06, from: 'edges' }, ease: 'power2.in' })
      gsap.fromTo('.line', { scaleX: 0 }, { scaleX: 1, scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'center center', scrub: true } })
    })
  }, { scope: ref })
  return (
    <div ref={ref} aria-hidden="true" className="relative h-48">
      <div className="absolute inset-0 flex">{Array.from({ length: 9 }, (_, i) => <span key={i} className="bar h-full flex-1 origin-bottom bg-linear-to-t from-aurora/20 via-ice/10 to-transparent motion-reduce:hidden"/>)}</div>
      <span className="line absolute inset-x-0 top-1/2 h-px bg-linear-to-r from-transparent via-aurora to-transparent"/>
    </div>
  )
}
