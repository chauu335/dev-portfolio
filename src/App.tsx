import { Backdrop } from "./components/background/Backdrop";
import { useScrollDriver } from "./hooks/useScrollDriver";
import { ArcNav } from "./layout/ArcNav";
import { TopBar } from "./layout/TopBar";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Experience } from "./sections/Experience";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";

function App() {
  const current = useScrollDriver();
  return (
    <>
      <Backdrop isHome={current === 0} />
      <TopBar />
      <ArcNav current={current} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </>
  );
}

export default App;
