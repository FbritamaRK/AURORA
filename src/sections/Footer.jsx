import { WhatsappLogoIcon, InstagramLogoIcon, FacebookLogoIcon, EnvelopeSimpleIcon, ArrowUpIcon } from '@phosphor-icons/react'
import { nav, destinations, wa } from '../data'
import credits from '../credits.json'
const social = [[WhatsappLogoIcon,'WhatsApp',wa()],[InstagramLogoIcon,'Instagram','#contact'],[FacebookLogoIcon,'Facebook','#contact'],[EnvelopeSimpleIcon,'Email','mailto:hello@example.com']]
const head = 'mb-4 font-serif text-sm uppercase tracking-[.2em] text-aurora'
const link = 'inline-block py-1.5 text-snow/70 transition hover:translate-x-1 hover:text-snow'
export default function Footer() {
  return (
    <footer className="border-t border-snow/15 bg-navy text-sm">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.4fr]">
        <div><p className="font-serif text-3xl tracking-[.3em]">AURORA</p><p className="mt-3 max-w-xs text-snow/70">Chase the Lights. Discover the Magic. Northern Lights journeys from Indonesia to Northern Europe.</p>
          <div className="mt-6 flex gap-2">{social.map(([Icon, l, href]) => <a key={l} href={href} aria-label={l} className="border border-snow/25 p-3 transition hover:border-aurora hover:bg-aurora hover:text-navy"><Icon size={20}/></a>)}</div></div>
        <nav><p className={head}>Explore</p>{nav.map(([l, id]) => <a key={id} href={`#${id}`} className={`${link} !block`}>{l}</a>)}</nav>
        <div><p className={head}>Destinations</p>{destinations.map(([n]) => <a key={n} href="#destinations" className={`${link} !block`}>{n}</a>)}</div>
        <div><p className={head}>Plan your trip</p><p className="mb-5 text-snow/70">Tell us your dates and we will help you choose.</p><a href={wa()} className="btn btn-main w-full">Chat with us</a></div>
      </div>
      <div className="border-t border-snow/10 px-6 py-6 text-xs text-snow/55">
        <div className="mx-auto max-w-7xl space-y-3">
          <details><summary className="cursor-pointer">Privacy Policy</summary><p className="mt-2 max-w-xl">This website has no forms and no tracking of its own. When you contact us through WhatsApp, we use your message only to answer your enquiry.</p></details>
          <p>Prices are indicative per person and confirmed at booking.</p>
          <p>Foto: {credits.map(c => <a key={c.name} className="mr-2 underline" href={c.page ?? `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(c.file.replaceAll(' ', '_'))}`}>{c.by}</a>)}</p>
          <div className="flex items-center justify-between gap-4"><p>© {new Date().getFullYear()} AURORA</p><a href="#home" className="btn btn-line">Back to top<ArrowUpIcon size={16}/></a></div>
        </div>
      </div>
    </footer>
  )
}
