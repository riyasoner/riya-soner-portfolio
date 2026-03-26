import { ChevronRight, Download, Briefcase } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import riyasonerImage from "../../assets/images/riya.png";
import resumePdf from "../../assets/resume/Riya Soner-Resume.pdf";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-800/50 border border-zinc-700 rounded-full text-zinc-400 text-xs font-medium mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Available for new opportunities
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-100 mb-6">
            Riya Soner
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 mb-8 max-w-lg leading-relaxed">
            Full Stack Developer | <span className="text-zinc-100">MERN Stack Engineer</span>.
            Experienced in developing responsive frontend applications, designing robust backend systems, and managing deployments using AWS, Docker, and CI/CD pipelines, with a strong focus on performance and scalability.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-8 py-3 bg-zinc-100 text-zinc-950 font-semibold rounded-lg hover:bg-zinc-200 transition-all flex items-center gap-2"
            >
              View Projects <ChevronRight size={18} />
            </a>
            <a
              href={resumePdf}
              download
              className="px-8 py-3 bg-zinc-900 text-zinc-100 border border-zinc-700 font-semibold rounded-lg hover:bg-zinc-800 transition-all flex items-center gap-2"
            >
              Download Resume <Download size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative justify-self-center md:justify-self-end"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 border-2 border-zinc-800 shadow-2xl">
            <ImageWithFallback
              src={riyasonerImage}
              alt="Riya Soner"
              className="w-full h-full object-cover object-[center_20%]"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 p-6 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 text-blue-500 rounded-lg">
                <Briefcase size={24} />
              </div>
              <div>
                <p className="text-zinc-100 font-bold text-xl">2.5+</p>
                <p className="text-zinc-400 text-xs">Years Experience</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
