import { Code2, Atom, Palette, Database, Github, GitBranch } from "lucide-react";

const skills = [
  { name: "JavaScript", icon: Code2 },
  { name: "React", icon: Atom },
  { name: "Tailwind CSS", icon: Palette },
  { name: "SQL", icon: Database },
  { name: "Git", icon: GitBranch },
  { name: "GitHub", icon: Github },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="section">
        <h2 className="text-4xl font-extrabold text-center mb-12">Skills<span className="text-indigo-600 dark:text-indigo-400">.</span></h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
          {skills.map(({name, icon:Icon}) => (
            <div key={name}
              className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white dark:bg-gray-900 shadow-md hover:shadow-2xl hover:scale-105 transition">
              <Icon size={32} className="mb-3 text-indigo-500 dark:text-indigo-400"/>
              <span className="text-sm font-medium">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}