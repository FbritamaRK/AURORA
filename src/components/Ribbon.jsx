import { motion } from 'motion/react'
const words = 'Reykjavik ✦ Tromsø ✦ Rovaniemi ✦ Abisko ✦ '.repeat(3)
export default function Ribbon() {
  return <div aria-hidden="true" className="relative z-10 -my-4 -mx-6 -rotate-2 overflow-hidden bg-linear-to-r from-aurora via-ice to-violet py-4 text-navy"><motion.div className="flex w-max whitespace-nowrap font-serif text-2xl" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 30, ease: 'linear', repeat: Infinity }}><span className="pr-2">{words}</span><span className="pr-2">{words}</span></motion.div></div>
}
