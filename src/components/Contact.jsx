import { User, Mail, MessageSquare, Github, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-100 dark:bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/40 via-transparent to-pink-100/30 dark:from-indigo-900/30 dark:to-pink-900/20 pointer-events-none"/>
      <div className="section relative z-10 max-w-4xl">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-extrabold gradient-text">Contact Me</h3>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Let’s create something great together.</p>
        </div>

        <form className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl space-y-6">
          <label className="relative block">
            <User className="absolute left-3 top-4 text-gray-400" size={20}/>
            <input type="text" placeholder="Your Name" className="w-full pl-10 p-4 rounded-lg border focus:ring-2 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700"/>
          </label>
          <label className="relative block">
            <Mail className="absolute left-3 top-4 text-gray-400" size={20}/>
            <input type="email" placeholder="Your Email" className="w-full pl-10 p-4 rounded-lg border focus:ring-2 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700"/>
          </label>
          <label className="relative block">
            <MessageSquare className="absolute left-3 top-4 text-gray-400" size={20}/>
            <textarea placeholder="Your Message" rows="4" className="w-full pl-10 p-4 rounded-lg border focus:ring-2 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700"/>
          </label>
          {/* For quick wiring, replace action with your Formspree endpoint */}
          <button type="submit" className="w-full btn-primary justify-center">Send Message</button>
        </form>

        <div className="flex justify-center mt-10 space-x-8 text-gray-600 dark:text-gray-400">
          <a href="https://github.com/harsh07sharma" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-500 hover:scale-110 transition-transform"><Github size={28}/></a>
          <a href="https://www.linkedin.com/in/harsh-sharma-261123222" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-500 hover:scale-110 transition-transform"><Linkedin size={28}/></a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=harsh12sharma88@gmail.com" className="hover:text-indigo-500 hover:scale-110 transition-transform"><Mail size={28}/></a>
        </div>
      </div>
    </section>
  );
}