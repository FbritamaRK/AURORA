import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import Journey from '../components/Journey'
import { CompassIcon, ShieldCheckIcon, CameraIcon, HeadsetIcon } from '@phosphor-icons/react'
import Photo from '../components/Photo'
const why = [
 [CompassIcon,'Expert guides','Guides who know the routes and the night sky, and choose where to go based on cloud cover that evening.','abisko'],
 [ShieldCheckIcon,'Safe travel','Clear briefings on cold weather, road conditions and what to pack before every outing.','rovaniemi'],
 [CameraIcon,'Unforgettable moments','Unhurried stops and simple camera tips, so you capture the lights and still enjoy them.','lake'],
 [HeadsetIcon,'Customer support','Reach our team on WhatsApp while planning and during your journey.','about'],
]
export default function Why() {
  const ref = useRef(), [on, setOn] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', v => { setOn(Math.min(3, Math.floor(v / .17))); setDone(v > .77) })
  const [done, setDone] = useState(false)
  // Setelah tab 4 selesai, panel memudar lalu alur perjalanan muncul
  const out = useTransform(scrollYProgress, [.7, .8], [1, 0]), outY = useTransform(scrollYProgress, [.7, .8], [0, -60])
  const into = useTransform(scrollYProgress, [.78, .9], [0, 1]), intoY = useTransform(scrollYProgress, [.78, .9], [80, 0])
  return (
    <section ref={ref} className="relative h-[420svh]">
      <div className="sticky top-0 h-svh overflow-clip">
        <motion.div style={{ opacity: out, y: outY }} inert={done} className="absolute inset-0 flex flex-col px-4 pb-4 pt-20 lg:px-8">
        <h2 className="text-4xl sm:text-6xl">Why choose us</h2>
          <p className="mb-4 mt-1 text-sm text-snow/70">Four reasons to let us handle the road north.</p>
        <div className="flex min-h-0 flex-1 flex-col gap-2 md:flex-row">
          {why.map(([Icon, title, desc, img], i) => (
            <button key={title} onClick={() => setOn(i)} aria-expanded={on === i} style={{ flexGrow: on === i ? 5 : 1 }} className="group relative min-h-16 min-w-0 basis-0 overflow-hidden rounded-lg text-left transition-[flex-grow] duration-700 ease-out">
              <Photo name={img} alt={title} className={`!absolute inset-0 transition duration-700 ${on === i ? '' : 'brightness-50 saturate-50'}`}/>
              <span className="absolute inset-0 bg-linear-to-t from-navy via-navy/30 to-transparent"/>
              <span className="absolute inset-x-4 bottom-4 md:inset-x-6 md:bottom-6">
                <span className="flex items-center gap-3"><Icon size={32} weight="duotone" className="shrink-0 text-aurora"/>{on === i && <span className="font-serif text-2xl sm:text-4xl">{title}</span>}</span>
                {on === i && <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }} className="mt-2 block max-w-md text-sm text-snow/85 sm:text-base">{desc}</motion.span>}
              </span>
              <span className="absolute right-3 top-3 font-serif text-3xl text-snow/50">0{i + 1}</span>
            </button>
          ))}
        </div>
        </motion.div>
        <motion.div style={{ opacity: into, y: intoY }} inert={!done} className="absolute inset-0 flex items-center px-4 pt-16"><Journey/></motion.div>
      </div>
    </section>
  )
}
