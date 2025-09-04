import { testimonials } from "../data/testimonials";
import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="section">
        <h2 className="text-4xl font-extrabold text-center mb-12">Testimonials<span className="text-indigo-600 dark:text-indigo-400">.</span></h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <figure key={i}
              className="relative bg-[#1118270d] dark:bg-white/5 rounded-2xl p-6 shadow border border-gray-100/50 dark:border-gray-700/50">
              <Quote className="absolute -top-3 -left-3 w-8 h-8 text-indigo-500"/>
              <blockquote className="text-gray-700 dark:text-gray-300">{t.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover"/>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.title}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}