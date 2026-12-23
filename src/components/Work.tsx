import { motion } from "motion/react";
import { Github, ArrowUpRight } from "lucide-react";
import Section from "./Section";
import ProjectMock from "./ProjectMock";
import { projects } from "../data/portfolio";
export default function Work() {
  return <Section id="work" title="Selected work"><div className="space-y-28">{projects.map((p, i) =>
    <motion.article key={p.name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: .8 }} className="grid items-center gap-10 lg:grid-cols-12">
      <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}><ProjectMock p={p}/></div>
      <div className="lg:col-span-5">
        <h3 className="text-5xl">{p.name}</h3><p className="mt-2 text-plum">{p.kind}, {p.year}</p>
        <ul className="mt-6 space-y-3 leading-relaxed">{p.points.map(t => <li key={t}>{t}</li>)}</ul>
        <p className="mt-6 border-y border-line py-3 text-sm">{p.stack.join(", ")}</p>
        <div className="mt-5 flex flex-wrap gap-6">
          {p.repo ? <a className="link flex gap-2" href={p.repo} target="_blank" rel="noreferrer"><Github size={18}/>GitHub</a> : <span className="opacity-60">GitHub link to be added</span>}
          {p.demo ? <a className="link flex gap-1" href={p.demo} target="_blank" rel="noreferrer">Live demo<ArrowUpRight size={18}/></a> : <span className="opacity-60">Live demo not available yet</span>}
        </div>
      </div>
    </motion.article>)}</div></Section>;
}
