import { useState } from "react";
import { motion } from "motion/react";
export default function Hero() {
  const [noPhoto, setNoPhoto] = useState(false);
  return <section id="top" className="mx-auto grid max-w-6xl items-end gap-12 px-6 py-16 md:grid-cols-[1.5fr_1fr] md:py-24">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
      <h1 className="text-7xl leading-[.9] sm:text-8xl lg:text-9xl">Hanishka<br/>Baviskar</h1>
      <p className="mt-10 max-w-lg font-display text-2xl leading-snug">A Computer Engineering student who builds for the web and puts AI to practical work who's Curious by nature, driven by ideas, and excited to build digital experiences that make a difference.
        </p>

       
      <p className="mt-4 text-plum">Software Engineer | Full Stack Developer | Applied AI</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a className="btn solid" href="#work">View projects</a>
        <a className="btn" href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
      </div>
    </motion.div>
    <div className="mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-t-full border border-line bg-shell">
      {noPhoto
        ? <div className="flex h-full flex-col items-center justify-center"><span className="font-display text-9xl italic text-plum">hb</span><span className="text-sm">Portrait placeholder</span></div>
        : <img src="/portrait.JPG" alt="Hanishka Baviskar" onError={() => setNoPhoto(true)} className="h-full w-full object-cover"/>}
    </div>
  </section>;
}
