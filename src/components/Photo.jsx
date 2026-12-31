import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
// Foto ada di public/images/<name>.jpg; bila belum ada, tampil gradasi
export default function Photo({ name, alt, className = '', parallax, fallback = 'tromso' }) {
  const [src, setSrc] = useState(name), ref = useRef()
  useGSAP(() => {
    if (!parallax) return
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('img', { yPercent: -20 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  }, { scope: ref })
  return <div ref={ref} className={`relative overflow-hidden bg-linear-to-br from-arctic via-emerald-900 to-navy ${className}`}><img src={`/images/${src}.jpg`} alt={alt} loading="lazy" onError={() => setSrc(fallback)} className={`w-full object-cover ${parallax ? 'h-[125%]' : 'h-full'}`}/></div>
}
