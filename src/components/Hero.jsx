import { ArrowRight, Mail, Github, Linkedin } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20">
      {/* soft animated background */}
      <div className="absolute inset-0 -z-10 opacity-60">
        <div className="w-[140%] h-[140%] -left-1/5 -top-1/4 absolute
                        bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))]
                        from-indigo-200/40 via-transparent to-transparent
                        dark:from-indigo-900/30 animate-float" />
      </div>

      <div className="section text-center">
        <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight">
          Hi, I’m <span className="gradient-text">Harsh Sharma</span>
        </h1>
        <p className="mt-5 max-w-3xl mx-auto text-lg sm:text-xl text-gray-600 dark:text-gray-300">
          I build <span className="font-semibold">fast, scalable</span> web apps with{" "}
          <span className="text-indigo-600 dark:text-indigo-400 font-medium">React</span>,{" "}
          <span className="text-indigo-600 dark:text-indigo-400 font-medium">JavaScript</span> & modern tooling.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#projects" className="btn-primary"><ArrowRight size={18}/> View My Work</a>
          <a href="#contact" className="btn-ghost"><Mail size={18}/> Hire Me</a>
        </div>

        <div className="mt-8 flex justify-center gap-6">
          <a aria-label="GitHub" target="_blank" rel="noopener noreferrer"
             href="https://github.com/harsh07sharma"
             className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"><Github/></a>
          <a aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"
             href="https://www.linkedin.com/in/harsh-sharma-261123222"
             className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"><Linkedin/></a>
          <a aria-label="Email" href="https://mail.google.com/mail/?view=cm&fs=1&to=harsh12sharma88@gmail.com"
             className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"><Mail/></a>
        </div>
      </div>
    </section>
  );
}