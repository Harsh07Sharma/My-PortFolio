import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 bg-gray-200 dark:bg-gray-950 dark:text-gray-400">
      <div className="section flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm">© {new Date().getFullYear()} <span className="font-semibold">Harsh Sharma</span>. All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="https://github.com/harsh07sharma" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-500 transition-colors"><Github size={22}/></a>
          <a href="https://www.linkedin.com/in/harsh-sharma-261123222" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-500 transition-colors"><Linkedin size={22}/></a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=harsh12sharma88@gmail.com" className="hover:text-indigo-500 transition-colors"><Mail size={22}/></a>
        </div>
      </div>
    </footer>
  );
}