import { useState } from "react";
import type { Project } from "../data/portfolio";
export default function ProjectMock({ p }: { p: Project }) {
  const [step, setStep] = useState(0);
  if (p.image) return <img src={p.image} alt={`${p.name} screenshot`} className="w-full border border-line"/>;
  return <figure>
    <button onClick={() => setStep((step + 1) % p.preview.length)} aria-label={`Show next ${p.name} preview screen`} className="group block w-full cursor-pointer p-6 text-left sm:p-12" style={{ background: p.color }}>
      <span className="block overflow-hidden rounded-lg bg-paper shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
        <span className="flex gap-1.5 border-b border-line p-3">{[0,1,2].map(i => <i key={i} className="size-2 rounded-full bg-line"/>)}</span>
        <span className="block p-6 sm:p-8">
          <span className="block font-display text-3xl">{p.name}</span>
          <span className="my-5 block border border-line bg-shell p-4" aria-live="polite">{p.preview[step]}</span>
          {[90, 70, 80].map(w => <span key={w} className="mb-3 block h-2 rounded bg-line" style={{ width: `${w - step * 12}%` }}/>)}
        </span>
      </span>
    </button>
    <figcaption className="mt-2 text-sm opacity-70">Simulated preview, not a real screenshot. Click to change screens.</figcaption>
  </figure>;
}
