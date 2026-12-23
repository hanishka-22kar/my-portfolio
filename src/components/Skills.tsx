import Section from "./Section";
import { skills } from "../data/portfolio";
export default function Skills() {
  return <Section id="skills" title="Skills"><dl>{Object.entries(skills).map(([k, v]) =>
    <div key={k} className="grid gap-3 border-b border-line px-2 py-7 transition-colors hover:bg-shell md:grid-cols-[1fr_2fr]">
      <dt className="text-sm text-plum">{k}</dt><dd className="font-display text-2xl leading-relaxed md:text-3xl">{v.join(", ")}</dd>
    </div>)}</dl></Section>;
}
