// App.tsx
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Products from "./components/Products";

function App() {
  return (
    <>
      <Hero />
      <Navbar />
      <About />
      <Products />
      <Experience />
      <Contact />
      {/* Your other sections */}
    </>
  );
}

export default App;