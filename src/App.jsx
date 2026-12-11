import { useState, useEffect } from "react";
import { MotionConfig } from "motion/react";
import Navbar from "./component/navbar";
import Footer from "./component/Footer";
import { startSmoothScroll } from "./component/smoothScroll";

import Home from "./screens/home";
import Projects from "./screens/projects";
import About from "./screens/about";
import Experience from "./screens/experience";
import Services from "./screens/services";
import Skills from "./screens/skills";
import Contact from "./screens/contact";

const lahoreTime = () =>
  new Date().toLocaleTimeString("en-PK", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

function App() {
  const [activeNav, setActiveNav] = useState("home");
  const [time, setTime] = useState(lahoreTime);

  useEffect(() => {
    const id = setInterval(() => setTime(lahoreTime()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => startSmoothScroll(), []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar activeNav={activeNav} setActiveNav={setActiveNav} time={time} />
      <Home />
      <Projects />
      <About />
      <Experience />
      <Skills />
      <Services />
      <Contact />
      <Footer time={time} />
    </MotionConfig>
  );
}

export default App;
