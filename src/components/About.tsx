import Section from "./Section";
import { education } from "../data/portfolio";
export default function About() {
  return <Section id="about" title="About"><div className="grid gap-14 md:grid-cols-2">
    <div><p className="font-display text-3xl leading-snug">I started with a diploma in Information Technology in Nashik and am now studying Computer Engineering at PICT, Pune.</p>
      <p className="mt-6 leading-relaxed">Along the way I’ve interned at HAL and Astraeus Next Gen, worked as a Software Engineer at FuzenApps, and built projects spanning AI news, document parsing and web security.</p>
      <p className="mt-6 border border-dashed border-line p-4 text-sm">Personal interests: to be added.</p></div>
    <ul>{education.map(([d, s, w]) => <li key={d} className="border-b border-line py-5 first:pt-0"><h3 className="text-2xl">{d}</h3><p>{s}</p><p className="text-sm opacity-70">{w}</p></li>)}</ul>
  </div></Section>;
}
