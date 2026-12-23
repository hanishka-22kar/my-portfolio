import { useState } from "react";
import { Menu, X } from "lucide-react";
const links = ["About", "Skills", "Work", "Experience", "Achievements", "Contact"];
export default function Nav() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-20 border-b border-line bg-paper/95">
    <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-6 py-4">
      <a href="#top" className="font-display text-2xl italic">Code & Curiosity with HB</a>
      <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
      <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 pt-4 text-sm lg:flex lg:w-auto lg:flex-row lg:gap-8 lg:pt-0`}>
        {links.map(l => <li key={l}><a className="hover:text-plum" href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a></li>)}
      </ul>
    </nav>
  </header>;
}
