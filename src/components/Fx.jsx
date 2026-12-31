import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
// Transisi masuk dan keluar section. Hanya opacity di pembungkus agar sticky/pin tetap bekerja
export default function Fx({ children }) {
  const ref = useRef()
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 95%', end: 'top 35%', scrub: .5 } })
      gsap.fromTo(ref.current.firstElementChild, { opacity: 1 }, { opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: ref.current, start: 'bottom 70%', end: 'bottom 5%', scrub: .5 } })
      const h = ref.current.querySelectorAll('h2')
      if (h.length) gsap.from(h, { y: 90, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 95%', end: 'top 30%', scrub: 1 } })
    })
  }, { scope: ref })
  return <div ref={ref}><div>{children}</div></div>
}
