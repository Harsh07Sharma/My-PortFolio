export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="section grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl font-extrabold mb-4">About<span className="text-indigo-600 dark:text-indigo-400">.</span></h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            I’m a <span className="font-semibold">Freelance Web Developer</span> who loves turning ideas into
            elegant, performant products. I focus on <span className="font-semibold">clean UI, strong UX</span>,
            and rock-solid code. When I’m not shipping features, I’m exploring tooling, animations, and DX.
          </p>
        </div>
        <div className="glass rounded-2xl p-6 shadow-lg">
          <ul className="grid sm:grid-cols-2 gap-3 text-sm">
            <li className="p-4 rounded-xl bg-white/70 dark:bg-gray-900/60 shadow">⚡ Responsive, accessible UI</li>
            <li className="p-4 rounded-xl bg-white/70 dark:bg-gray-900/60 shadow">🔌 API integration & state mgmt</li>
            <li className="p-4 rounded-xl bg-white/70 dark:bg-gray-900/60 shadow">🚀 Performance & SEO best-practices</li>
            <li className="p-4 rounded-xl bg-white/70 dark:bg-gray-900/60 shadow">🧪 Clean code & testing mindset</li>
          </ul>
        </div>
      </div>
    </section>
  );
}