import Section from "./Section";
import { experience } from "../data/portfolio";
export default function Experience() {
  return <Section id="experience" title="Experience"><ol>{experience.map(e =>
    <li key={e.org} className="grid gap-4 md:grid-cols-[1fr_2fr]">
      <p className="text-sm md:pt-2">{e.when}<br/><span className="opacity-70">{e.place}</span></p>
      <div className="relative border-l border-line pb-14 pl-8"><i className="absolute -left-[5px] top-3 size-2.5 rounded-full bg-plum"/>
        <h3 className="text-3xl">{e.role}</h3><p className="text-plum">{e.org}</p>
        <ul className="mt-4 space-y-2 leading-relaxed">{e.points.map(p => <li key={p}>{p}</li>)}</ul>
      </div>
    </li>)}</ol></Section>;
}
