import { ExternalLink, Github, X } from "lucide-react";
import { useState } from "react";
import { projects } from "../data/projects";

export default function Projects() {
  const [preview, setPreview] = useState(null);

  return (
    <section id="projects" className="py-20 bg-gray-100 dark:bg-gray-900">
      <div className="section">
        <h2 className="text-4xl font-extrabold text-center mb-12">Projects<span className="text-indigo-600 dark:text-indigo-400">.</span></h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <article key={i}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition">
              {p.image ? (
                <button onClick={() => setPreview(p.image)} className="block w-full">
                  <img src={p.image} alt={p.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"/>
                </button>
              ) : (
                <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600" />
              )}

              <div className="p-6">
                <h3 className="text-xl font-semibold group-hover:text-indigo-500 transition">{p.title}</h3>
                <p className="mt-3 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{p.description}</p>

                {p.stack?.length && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((s, idx) => (
                      <span key={idx} className="px-2 py-1 text-xs rounded-md bg-gray-200 dark:bg-gray-700">{s}</span>
                    ))}
                  </div>
                )}

                <div className="flex gap-3 mt-6">
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
                      <ExternalLink size={16}/> Live Demo
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm">
                      <Github size={16}/> Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {preview && (
        <div className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
             onClick={() => setPreview(null)}>
          <button className="absolute top-6 right-6 text-white" aria-label="Close" onClick={() => setPreview(null)}><X size={28}/></button>
          <img src={preview} alt="Preview" className="max-h-[80vh] rounded-xl shadow-2xl" />
        </div>
      )}
    </section>
  );
}