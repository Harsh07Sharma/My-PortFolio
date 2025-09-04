import { experience } from "../data/experience";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-100 dark:bg-gray-900">
      <div className="section">
        <h2 className="text-4xl font-extrabold text-center mb-12">Work Experience<span className="text-indigo-600 dark:text-indigo-400">.</span></h2>

        <div className="relative">
          <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-1 bg-gray-200 dark:bg-gray-700 rounded-full"/>
          <ul className="space-y-10">
            {experience.map((e, i) => (
              <li key={i} className="relative">
                <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 -translate-y-1/2 top-4 w-10 h-10 rounded-full flex items-center justify-center bg-indigo-600 text-white shadow">
                  <Briefcase size={18}/>
                </div>
                <div className={`ml-16 sm:ml-0 sm:w-1/2 ${i%2? "sm:ml-auto":"sm:mr-auto"}`}>
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 border border-gray-100/50 dark:border-gray-700/50">
                    <div className="flex flex-wrap justify-between gap-2">
                      <h3 className="text-lg font-semibold">{e.role}</h3>
                      <span className="text-sm text-gray-500">{e.period}</span>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">{e.org}</p>
                    <ul className="mt-4 space-y-2 list-disc pl-5 text-sm text-gray-700 dark:text-gray-300">
                      {e.points.map((p, idx) => <li key={idx}>{p}</li>)}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}