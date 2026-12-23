import { MotionConfig } from "motion/react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
export default function App() {
  return <MotionConfig reducedMotion="user">
    <Nav/><main><Hero/><About/><Skills/><Work/><Experience/><Achievements/><Contact/></main>
  </MotionConfig>;
}
