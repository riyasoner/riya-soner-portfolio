import { Github, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 bg-zinc-950 border-t border-zinc-900">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-xl font-bold tracking-tighter text-zinc-100">
          RIYA.SONER<span className="text-blue-500">_</span>
        </div>
        <p className="text-zinc-500 text-sm">
          © {new Date().getFullYear()} Riya Soner. Software Engineer.
        </p>
        <div className="flex items-center gap-6">
          <a href="https://github.com/riyasoner" className="text-zinc-500 hover:text-zinc-100 transition-colors"><Github size={20} /></a>
          <a href="https://www.linkedin.com/in/riyasoner" className="text-zinc-500 hover:text-zinc-100 transition-colors"><Linkedin size={20} /></a>
          <a href="mailto:riyasoner@gmail.com" className="text-zinc-500 hover:text-zinc-100 transition-colors"><Mail size={20} /></a>
        </div>
      </div>
    </footer>
  );
};
