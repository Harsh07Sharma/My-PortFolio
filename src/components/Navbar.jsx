import { Menu, X, Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

const links = ["Home", "Projects", "Skills", "Experience", "Testimonials", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [active, setActive] = useState("Home");

  // theme
  useEffect(() => {
    const root = document.documentElement;
    dark ? root.classList.add("dark") : root.classList.remove("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // active link on scroll
  useEffect(() => {
    const ids = links.map(l => l.toLowerCase());
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => e.isIntersecting && setActive(e.target.id[0].toUpperCase() + e.target.id.slice(1)));
      },
      { rootMargin: "-50% 0px -45% 0px", threshold: 0 }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-50 glass shadow-sm">
      <div className="section py-4 flex items-center justify-between">
        <a href="#home" className="text-xl font-bold text-indigo-600 dark:text-indigo-400">Harsh Sharma</a>

        <ul className="hidden md:flex items-center gap-8 font-medium">
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`}
                 className={`relative transition-colors ${active===l ? "text-indigo-600 dark:text-indigo-400" : "text-gray-700 dark:text-gray-200"}`}>
                {l}
                <span className={`absolute left-0 -bottom-1 h-0.5 bg-indigo-500 dark:bg-indigo-400 transition-all
                                 ${active===l ? "w-full" : "w-0 group-hover:w-full"}`}/>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button aria-label="Toggle theme"
                  onClick={() => setDark(d => !d)}
                  className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
            {dark ? <Sun size={20} className="text-yellow-400"/> : <Moon size={20} className="text-indigo-500"/>}
          </button>
          <button className="md:hidden" onClick={() => setOpen(o => !o)} aria-label="Toggle menu">
            {open ? <X size={26}/> : <Menu size={26}/>}
          </button>
        </div>
      </div>

      {/* mobile */}
      <div className={`md:hidden origin-top transition-all ${open ? "scale-y-100" : "scale-y-0"} glass`}>
        <ul className="section py-4 flex flex-col gap-3 font-medium">
          {links.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
                 className="block py-2 hover:text-indigo-500 dark:hover:text-indigo-400">
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}