import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { CheckIcon, XIcon, ArrowLeftIcon, ArrowRightIcon } from '@phosphor-icons/react'
import Photo from '../components/Photo'
import { packages, details, more, wa } from '../data'
// Urutan posisi: depan, kanan, kanan jauh, kiri jauh, kiri
const at = (x, scale, zIndex, rotateY, b, opacity = 1) => ({ x, scale, zIndex, rotateY, opacity, filter: `brightness(${b})` })
const pos = [at('0%',1,5,0,1), at('68%',.82,3,-18,.5), at('115%',.66,1,-28,.3,.6), at('-115%',.66,1,28,.3,.6), at('-68%',.82,3,18,.5)]
const imgs = ['tromso','rovaniemi','reykjavik','abisko','lofoten']

export default function Packages() {
  const ref = useRef(), [front, setFront] = useState(0), [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', v => { if (!open) setFront(Math.min(4, Math.floor(v * 5))) })
  const [name, place, days, price] = packages[front], d = details[name], m = more[name]
  return (
    <section id="packages" ref={ref} className="relative h-[440svh]">
      <div className="sticky top-0 flex h-svh flex-col overflow-clip px-4 pb-4 pt-20">
        <h2 className="text-center text-4xl sm:text-6xl">Tour packages</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-sm text-snow/70">Five ways north. Scroll to compare, then open the one that fits your nights.</p>
        <div className={`mx-auto mt-4 grid min-h-0 w-full max-w-7xl flex-1 grid-rows-[minmax(0,1fr)] gap-4 ${open ? 'lg:grid-cols-[22rem_1fr]' : ''}`}>
          <div className={`relative items-center justify-center [perspective:1400px] ${open ? 'hidden lg:flex' : 'flex'}`}>
            {packages.map((p, i) => { const rel = (i - front + 5) % 5; return (
              <motion.article key={p[0]} initial={false} animate={{ ...pos[rel], opacity: open && rel ? 0 : pos[rel].opacity }} transition={{ duration: .7, ease: [.22, 1, .36, 1] }} onClick={() => setFront(i)} className="absolute flex h-full max-h-[32rem] w-[min(22rem,80vw)] flex-col overflow-hidden rounded-lg border border-snow/20 bg-arctic shadow-2xl">
                <Photo name={imgs[i]} alt={p[0]} className="min-h-0 flex-1"/>
                <div className="p-5"><h3 className="text-3xl">{p[0]}</h3><p className="text-sm text-snow/65">{p[1]} · {p[2]}</p><p className="mt-3 font-serif text-4xl text-aurora">{p[3]}</p><p className="text-xs text-snow/55">per person, indicative</p>
                  <button tabIndex={rel ? -1 : 0} onClick={() => setOpen(true)} className="btn btn-main mt-4 w-full !justify-between">View details<ArrowRightIcon size={18}/></button></div>
              </motion.article>) })}
          </div>
          <AnimatePresence mode="wait">{open && (
            <motion.div key={name} data-lenis-prevent initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: .45 }} className="min-h-0 overflow-y-auto overscroll-contain rounded-lg border border-snow/15 bg-navy/80 p-6 backdrop-blur-xl lg:p-8">
              <button onClick={() => setOpen(false)} className="btn btn-line"><ArrowLeftIcon size={16}/>All packages</button>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-3"><div><h3 className="text-4xl">{name}</h3><p className="text-snow/65">{place} · {days}</p></div><p className="font-serif text-4xl text-aurora">{price}</p></div>
              <p className="mt-4 max-w-2xl text-snow/80">{m.about}</p>
              <dl className="mt-5 grid grid-cols-3 gap-2">{[['Stay', m.stay], ['Group size', m.group], ['Activity', m.level]].map(([k, v]) => <div key={k} className="rounded border border-snow/10 bg-snow/5 p-3"><dt className="text-xs text-snow/55">{k}</dt><dd className="text-sm">{v}</dd></div>)}</dl>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div><h4 className="text-2xl">Included</h4><ul className="mt-2 space-y-2 text-sm">{d.includes.map(t => <li key={t} className="flex gap-2"><CheckIcon size={18} className="text-aurora"/>{t}</li>)}</ul><h4 className="mt-5 text-2xl">Not included</h4><ul className="mt-2 space-y-2 text-sm text-snow/65">{m.excludes.map(t => <li key={t} className="flex gap-2"><XIcon size={18}/>{t}</li>)}</ul></div>
                <div><h4 className="text-2xl">Itinerary</h4><ol className="mt-2 border-l border-aurora/40">{d.days.map((t, i) => <motion.li key={t} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .15 + i * .07 }} className="relative pb-3 pl-5 text-sm"><span className="absolute -left-1 top-1.5 size-2 bg-aurora"/><b className="block text-aurora">Day {i + 1}</b>{t}</motion.li>)}</ol></div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3"><a href={wa(`Halo AURORA, saya ingin memesan paket ${name}.`)} className="btn btn-main">Book Now</a><a href={wa(`Halo AURORA, saya punya pertanyaan tentang ${name}.`)} className="btn btn-line">Ask a question</a></div>
            </motion.div>)}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
