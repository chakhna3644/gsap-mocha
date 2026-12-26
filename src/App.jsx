import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import NavBar from "./Components/NavBar";
import Hero from "./Components/Hero";
import CockTails from "./Components/CockTails";
import About from "./Components/About";
import Art from "./Components/Art";
import Menu from "./Components/Menu";
gsap.registerPlugin(ScrollTrigger, SplitText);
const App = () => {
  return (
    <main>
      <NavBar />
      <Hero />
      <CockTails />
      <About />
      <Art />
      <Menu />
    </main>
  );
};

export default App;
