import { useState } from "react";
import { Github, Linkedin } from "lucide-react";
import { profile } from "../data/portfolio";
export default function Contact() {
  const [status, setStatus] = useState("Copy email");
  const copy = () => navigator.clipboard.writeText(profile.email).then(() => setStatus("Copied"), () => setStatus("Couldn’t copy, select the address"));
  return <section id="contact" className="bg-ink px-6 py-28 text-paper"><div className="mx-auto max-w-6xl">
    <h2 className="text-6xl md:text-8xl">Let’s work together.</h2>
    <a href={`mailto:${profile.email}`} className="link mt-10 block break-all font-display text-2xl md:text-4xl">{profile.email}</a>
    <div className="mt-10 flex flex-wrap gap-8">
      <button className="link" onClick={copy} aria-live="polite">{status}</button>
      <a className="link flex gap-2" href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/>GitHub</a>
      <a className="link flex gap-2" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/>LinkedIn</a>
      <a className="link" href="#top">Back to top</a>
    </div>
  </div></section>;
}
