import Section from "./Section";
import { achievements } from "../data/portfolio";
export default function Achievements() {
  return <Section id="achievements" title="Achievements">
    <ul>{achievements.map(([t, d]) => <li key={t} className="grid gap-2 border-b border-line py-7 md:grid-cols-2"><h3 className="text-3xl">{t}</h3><p>{d}</p></li>)}</ul>
    <p className="mt-8 border border-dashed border-line p-4 text-sm">Certifications: to be added.</p>
  </Section>;
}
