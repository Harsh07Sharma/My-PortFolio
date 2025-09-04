// import Navbar from "./Components/Navbar";
// import Hero from "./Components/Hero";
// import Projects from "./Components/Projects";
// import Skills from "./Components/Skills";
// import Contact from "./Components/Contact";
// import Footer from "./Components/Footer";

// export default function App() {
//   return (
//     <div className="bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white min-h-screen">
//       <Navbar />
//       <Hero />
//       <Projects />
//       <Skills />
//       <Contact />
//       <Footer />
//     </div>
//   );
// }



import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}