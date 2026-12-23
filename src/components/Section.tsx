import type { ReactNode } from "react";
export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="mx-auto max-w-6xl border-t border-line px-6 py-24 md:py-32">
    <h2 className="mb-14 text-5xl md:text-7xl">{title}</h2>{children}
  </section>;
}
