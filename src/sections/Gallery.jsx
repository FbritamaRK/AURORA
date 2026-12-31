import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react'
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import Photo from '../components/Photo'
const shots = [
 ['lake','Aurora reflections','Green light mirrored on still water.','Still water'],
 ['about','Kakslauttanen, Finland','Glass igloos among snowy pines.','Lapland · Finland'],
 ['burst','Aurora corona','Rays of red and green spreading overhead.','Overhead'],
 ['lofoten','Snowy peaks','Purple and green over winter mountains.','Winter mountains'],
 ['stars','Starry night','A dark, clear sky: ideal for watching.','Clear sky'],
 ['abisko','Abisko, Sweden','A wide arc above a quiet snowfield.','Lapland · Sweden'],
 ['tromso','Tromsø, Norway','Curtains of light over the treeline.','Northern Norway'],
 ['reykjavik','Iceland','Mountains and water under a glowing sky.','South of the Arctic Circle'],
]
const STEP = 26
function Panel({ i, progress, radius, img, label, onOpen }) {
  const deg = useTransform(progress, p => (i - p * (shots.length - 1)) * STEP)
  const x = useTransform(deg, d => Math.sin(d * Math.PI / 180) * radius)
  const z = useTransform(deg, d => (1 - Math.cos(d * Math.PI / 180)) * radius)
  const rotateY = useTransform(deg, d => -d)
  const opacity = useTransform(deg, d => Math.abs(d) > 75 ? 0 : 1)
  return (
    <motion.button onClick={onOpen} style={{ x, z, rotateY, opacity }} aria-label={`Perbesar foto ${label}`} className="absolute h-[50svh] w-[min(22rem,62vw)] overflow-hidden rounded-lg border border-snow/15">
      <Photo name={img} alt={label} className="h-full w-full"/>
    </motion.button>
  )
}
export default function Gallery() {
  const [active, setActive] = useState(null), dialog = useRef(), ref = useRef()
  const [radius, setRadius] = useState(800)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 })
  const [index, setIndex] = useState(0), last = shots.length - 1
  useMotionValueEvent(scrollYProgress, 'change', v => setIndex(Math.round(v * last)))
  const go = d => { const el = ref.current, n = Math.min(last, Math.max(0, index + d)); scrollTo({ top: el.getBoundingClientRect().top + scrollY + (el.offsetHeight - innerHeight) * n / last, behavior: 'smooth' }) }
  const [, title, note, place] = shots[index]
  useEffect(() => { const f = () => setRadius(Math.min(352, innerWidth * .62) / (2 * Math.sin(STEP * Math.PI / 360)) + 12); f(); addEventListener('resize', f); return () => removeEventListener('resize', f) }, [])
  useEffect(() => { if (active) dialog.current.showModal() }, [active])
  return (
    <section ref={ref} className="relative h-[420svh]">
      <div className="sticky top-0 h-svh overflow-clip">
        <div className="absolute inset-x-0 top-20 text-center"><h2 className="text-4xl sm:text-6xl">Gallery</h2><p className="mt-1 px-6 text-sm text-snow/70">Moments from the north. Tap a photo to see it larger.</p></div>
        <div className="absolute inset-x-0 top-[48%] flex h-0 items-center justify-center [perspective:1100px] [transform-style:preserve-3d]">
          {shots.map(([img, label], i) => <Panel key={img} i={i} progress={progress} radius={radius} img={img} label={label} onOpen={() => setActive(img)}/>)}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[46svh] items-end justify-between gap-4 bg-linear-to-t from-navy via-navy/70 to-transparent px-5 pb-6 lg:px-12 [transform:translateZ(600px)]">
          <div aria-live="polite" className="min-h-36">
            <AnimatePresence mode="wait">
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: .35 }}>
                <p className="text-xs uppercase tracking-[.3em] text-aurora">{place}</p>
                <p className="font-serif text-5xl leading-none drop-shadow-lg sm:text-8xl">{title}</p>
                <p className="mt-2 max-w-xs text-sm text-snow/80">{note}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="pointer-events-auto flex shrink-0 flex-col items-end gap-3">
            <p className="text-xs">0{index + 1} <span className="text-snow/50">/ 0{shots.length}</span></p>
            <span className="h-0.5 w-24 bg-snow/20 sm:w-32"><span className="block h-full bg-snow transition-all duration-500" style={{ width: `${(index + 1) / shots.length * 100}%` }}/></span>
            <div className="flex gap-2">{[[-1, CaretLeftIcon, 'Foto sebelumnya'], [1, CaretRightIcon, 'Foto berikutnya']].map(([d, Icon, l]) => <button key={l} onClick={() => go(d)} aria-label={l} className="border border-snow/30 bg-navy/60 p-3 transition hover:bg-aurora hover:text-navy"><Icon size={18}/></button>)}</div>
          </div>
        </div>
      </div>
      {active && <dialog ref={dialog} onClose={() => setActive(null)} onClick={() => dialog.current.close()} className="m-auto w-[90vw] max-w-4xl bg-transparent text-snow backdrop:bg-black/90"><Photo name={active} alt={active} className="aspect-video"/><button className="mt-3 text-sm">Tutup</button></dialog>}
    </section>
  )
}
