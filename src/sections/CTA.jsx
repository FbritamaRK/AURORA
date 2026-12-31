import Reveal from '../components/Reveal'
import Photo from '../components/Photo'
import { wa } from '../data'
export default function CTA() {
  return <section id="contact" className="fade-y relative text-center"><Photo name="stars" alt="" parallax className="!absolute inset-0 opacity-50"/><Reveal className="wrap relative !py-40"><h2 className="text-4xl sm:text-5xl">YOUR AURORA ADVENTURE STARTS HERE.</h2><p className="mt-5 text-snow/75">Tell us when you want to go and we will help you plan it.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><a href={wa()} className="btn btn-main">Book Your Adventure</a><a href={wa('Halo AURORA, saya punya pertanyaan.')} className="btn btn-line">Contact Us</a></div></Reveal></section>
}
