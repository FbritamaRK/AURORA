import { useEffect, useState } from 'react'
const rand = (min, max) => min + Math.random() * (max - min)
// Satu komet yang muncul di posisi dan waktu acak, jeda antara min–max detik
export default function Comet({ min, max }) {
  const [comet, setComet] = useState(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer
    const next = () => { timer = setTimeout(() => { setComet({ id: Math.random(), top: rand(0, 60), left: rand(30, 100), width: rand(80, 180), time: rand(1.1, 2) }); next() }, rand(min, max) * 1000) }
    next()
    return () => clearTimeout(timer)
  }, [min, max])
  return comet && <span key={comet.id} className="meteor" style={{ top: `${comet.top}%`, left: `${comet.left}%`, width: comet.width, animationDuration: `${comet.time}s` }}/>
}
