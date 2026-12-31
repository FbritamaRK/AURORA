// Lapisan tipis di atas halaman: aurora samar dan bintang jatuh
const stars = [[8,62,0,9],[2,88,3.5,11],[24,40,6,13],[12,97,8.5,10],[40,74,11,15]]
export default function Meteors() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden mix-blend-screen motion-reduce:hidden">
      <span className="veil -left-1/4 bg-[linear-gradient(100deg,transparent_20%,#6EE7B7_45%,#8DD8F5_60%,transparent_80%)]"/>
      <span className="veil veil-b -right-1/4 bg-[linear-gradient(80deg,transparent_25%,#A78BFA_50%,#6EE7B7_65%,transparent_80%)]"/>
      {Array.from({ length: 28 }, (_, i) => <span key={`t${i}`} className="twinkle" style={{ top: `${(i * 37 + 11) % 97}%`, left: `${(i * 61 + 7) % 98}%`, width: 2 + i % 3, height: 2 + i % 3, animationDelay: `${-(i * .7)}s`, animationDuration: `${2.5 + i % 5 * .8}s` }}/>)}
      {stars.map(([top, left, delay, dur]) => <span key={delay} className="meteor" style={{ top: `${top}%`, left: `${left}%`, animationDelay: `${delay}s`, animationDuration: `${dur}s` }}/>)}
    </div>
  )
}
