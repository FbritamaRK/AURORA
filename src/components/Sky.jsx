import Night from './Night'
// Latar tetap di belakang seluruh konten
export default function Sky() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <span className="veil -left-1/4 bg-[linear-gradient(100deg,transparent_20%,#6EE7B7_45%,#8DD8F5_60%,transparent_80%)]"/>
      <span className="veil veil-b -right-1/4 bg-[linear-gradient(80deg,transparent_25%,#A78BFA_50%,#6EE7B7_65%,transparent_80%)]"/>
      <Night/>
    </div>
  )
}
