import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Night from '../components/Night'
import Aurora from '../reactbits/Aurora'
import { wa } from '../data'
const names = ['Northern Europe','Reykjavik','Tromsø','Rovaniemi','Abisko']
const slides = ['hero','reykjavik','tromso','rovaniemi','abisko']

export default function Hero() {
  const ref = useRef(), [i, setI] = useState(0)
    // Otomatis ganti tiap 5 detik; mulai dalam keadaan jeda bila pengguna memilih gerak minimal
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => { if (paused) return; const t = setTimeout(() => setI(n => (n + 1) % 5), 5000); return () => clearTimeout(t) }, [i, paused])
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const scrollTrigger = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.copy', { y: 120, opacity: 0, ease: 'none', scrollTrigger })
    })
  }, { scope: ref })
  return (
    <section id="home" ref={ref} className="relative flex min-h-svh items-center overflow-hidden">
      <div className="fade-b absolute inset-0 bg-linear-to-b from-navy via-arctic to-navy">
      <AnimatePresence><motion.div key={i} className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(/images/${slides[i]}.jpg)` }} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }}/></AnimatePresence>
      <div className="absolute inset-0 bg-radial from-navy/55 to-transparent"/>
      <div className="absolute inset-0 opacity-45 mix-blend-screen"><Aurora colorStops={['#6EE7B7','#8DD8F5','#6EE7B7']} amplitude={1.2} blend={.6}/></div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-navy via-navy/70 to-transparent"/>
      </div>
      <Night/>
      <div className="copy relative mx-auto w-full max-w-4xl px-6 text-center">
        <h1 className="text-5xl leading-none sm:text-7xl lg:text-8xl">
          {['Chase the lights,', 'experience the magic.'].map((line, n) => (
            <span key={line} className="block overflow-hidden pb-2"><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: .3 + n * .15, duration: 1, ease: [.22, 1, .36, 1] }} className={`block ${n ? 'bg-linear-to-r from-aurora to-ice bg-clip-text text-transparent' : ''}`}>{line}</motion.span></span>))}
        </h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9, duration: .8 }}>
          <p className="mx-auto mt-5 max-w-md text-snow/75">Discover the breathtaking beauty of the Northern Lights with unforgettable Arctic adventures.</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-7"><a href={wa()} className="btn btn-main">Book your trip</a><a href="#destinations" className="border-b border-snow/30 pb-1 text-sm transition hover:border-aurora hover:text-aurora">Explore destinations</a></div>
        </motion.div>
      </div>
      <motion.a href="#about" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: .9 }} className="absolute bottom-6 left-6 hidden items-center gap-3 text-xs uppercase tracking-[.3em] text-snow/70 hover:text-aurora md:flex"><span className="relative h-10 w-px overflow-hidden bg-snow/25"><motion.span animate={{ y: ['-100%', '100%'] }} transition={{ duration: 1.8, repeat: Infinity }} className="absolute inset-0 bg-aurora"/></span>Take me there</motion.a>
      <div className="absolute bottom-6 right-6 flex items-center gap-3 text-xs">
        <span aria-live="polite" className="mr-2 text-snow/70">{names[i]}</span>
        {slides.map((s, n) => <button key={s} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} className="py-3"><span className={`block h-0.5 overflow-hidden rounded bg-snow/25 transition-all ${n === i ? 'w-10' : 'w-4'}`}>{n === i && <motion.span key={`${i}${paused}`} initial={{ width: paused ? '100%' : '0%' }} animate={{ width: '100%' }} transition={{ duration: 5, ease: 'linear' }} className="block h-full bg-aurora"/>}</span></button>)}
        <button onClick={() => setPaused(!paused)} aria-label={paused ? 'Putar slide' : 'Jeda slide'} className="rounded-full p-2 transition hover:bg-snow/10">{paused ? <Play size={14}/> : <Pause size={14}/>}</button>
      </div>
    </section>
  )
}
