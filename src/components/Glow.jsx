// Peralihan antar section: tirai cahaya aurora yang lembut
export default function Glow() {
  return <div aria-hidden="true" className="pointer-events-none relative z-0 -my-40 h-80 mix-blend-screen fade-y">{[['8%','#6EE7B7'],['30%','#8DD8F5'],['52%','#6EE7B7'],['74%','#A78BFA']].map(([left, c], i) => <span key={left} className="curtain" style={{ left, background: `linear-gradient(transparent, ${c}, transparent)`, animationDelay: `${-i * 2.5}s` }}/>)}</div>
}
