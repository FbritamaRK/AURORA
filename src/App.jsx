import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import Destinations from './sections/Destinations'
import Packages from './sections/Packages'
import Gallery from './sections/Gallery'
import Sky from './components/Sky'
import AboutUs from './sections/AboutUs'
import Faq from './sections/Faq'
import Fx from './components/Fx'
import Why from './sections/Why'
import Tagline from './components/Tagline'
import Comet from './components/Comet'
import CTA from './sections/CTA'
import Footer from './sections/Footer'
gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => { addEventListener("load", () => ScrollTrigger.refresh(), { once: true }) }, [])
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ anchors: true, lerp: 0.075, wheelMultiplier: 0.9 })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(raf)
    return () => { gsap.ticker.remove(raf); lenis.destroy() }
  }, [])
  useEffect(() => { document.fonts.ready.then(() => ScrollTrigger.refresh()) }, [])
  return (<><Sky/><div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden"><Comet min={20} max={40}/></div><Navbar/><main><Hero/>{[AboutUs, Why, Destinations, Tagline, Packages, Gallery, Faq].map((S, i) => <Fx key={i}><S/></Fx>)}<CTA/></main><Footer/></>)
}
