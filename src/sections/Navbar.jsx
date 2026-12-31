import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ListIcon, XIcon } from '@phosphor-icons/react'
import { nav, wa } from '../data'
export default function Navbar() {
  const [open, setOpen] = useState(false), [solid, setSolid] = useState(false), [current, setCurrent] = useState('home'), [hover, setHover] = useState(null)
  useEffect(() => {
    const f = () => {
      setSolid(scrollY > 40)
      // section aktif = yang paling akhir melewati tengah layar
      const tops = nav.map(([, id]) => [id, document.getElementById(id)?.getBoundingClientRect().top ?? Infinity]).filter(([, t]) => t < innerHeight / 2)
      if (tops.length) setCurrent(tops.sort((a, b) => b[1] - a[1])[0][0])
    }
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  const glass = solid || open ? 'border-snow/10 bg-navy/60 shadow-[0_10px_40px_rgba(0,0,0,.3)] backdrop-blur-2xl' : 'border-transparent'
  return (
    <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .8 }} className="fixed inset-x-3 top-3 z-40 mx-auto max-w-6xl">
      <div className={`flex h-14 items-center justify-between rounded-full border pl-6 pr-2 transition-all duration-500 ${glass}`}>
        <a href="#home" className="text-sm tracking-[.45em]">AURORA</a>
        <nav className="hidden lg:flex" onMouseLeave={() => setHover(null)}>
          {nav.map(([l, id]) => (
            <a key={id} href={`#${id}`} onMouseEnter={() => setHover(id)} aria-current={current === id ? 'true' : undefined} className={`relative px-4 py-2 text-sm transition-colors ${current === id ? 'text-snow' : 'text-snow/60 hover:text-snow'}`}>
              {(hover ?? current) === id && <motion.span layoutId="pill" transition={{ type: 'spring', stiffness: 350, damping: 32 }} className="absolute inset-0 rounded-full bg-snow/10"/>}
              <span className="relative">{l}</span>
            </a>))}
        </nav>
        <div className="flex items-center gap-1">
          <a href={wa()} className="group relative overflow-hidden rounded-full border border-aurora/60 px-5 py-2 text-sm text-snow transition-colors duration-300 hover:text-navy"><span className="absolute inset-0 translate-y-full bg-aurora transition-transform duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0"/><span className="relative group-focus-visible:text-navy">Book trip</span></a>
          <button className="p-2.5 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <XIcon size={22}/> : <ListIcon size={22}/>}</button>
        </div>
      </div>
      <AnimatePresence>{open && (
        <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-2 rounded-3xl border border-snow/10 bg-navy/95 p-3 lg:hidden">
          {nav.map(([l, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-full px-4 py-3 hover:bg-snow/10">{l}</a>)}
        </motion.nav>)}
      </AnimatePresence>
    </motion.header>
  )
}
