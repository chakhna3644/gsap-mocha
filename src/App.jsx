import { ScrollTrigger, SplitText } from "gsap/all";
import NavBar from "./Components/NavBar";
import Hero from "./Components/Hero";
const App = () => {
  return (
    <main>
      <NavBar />
      <Hero />
      <div className="h-dvh bg-black" />
    </main>
  );
};

export default App;
