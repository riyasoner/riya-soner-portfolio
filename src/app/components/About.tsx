import { SectionHeading } from "./SectionHeading";

export const About = () => {
  return (
    <section id="about" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="About Me"
          subtitle="Focused on building scalable, high-performance applications and reliable backend systems."
        />

        <div className="grid md:grid-cols-2 gap-16 items-start">

          <div className="space-y-6 text-lg text-zinc-400 leading-relaxed">

            <p>
              I am a Full Stack Developer with 2.5+ years of experience in building scalable web applications
              and backend systems using the <span className="text-zinc-100 font-medium">MERN stack</span>.
            </p>

            <p>
              I have worked on multiple production-level applications, including accounting platforms,
              service-based systems, and booking solutions. My expertise lies in designing REST APIs,
              backend architecture, and developing responsive user interfaces.
            </p>

            <p>
              I also have hands-on experience with deployment workflows and infrastructure, working with
              <span className="text-zinc-100 font-medium"> AWS, Docker, and CI/CD pipelines </span>
              to ensure applications are reliable, scalable, and production-ready.
            </p>

            <p>
              I have experience working in both <span className="text-zinc-100 font-medium">remote (WFH) </span>
              and <span className="text-zinc-100 font-medium">on-site environments</span>,
              collaborating effectively within teams and adapting to different development workflows.
            </p>

            <p>
              I focus on writing clean, maintainable code and building systems that solve real-world business problems,
              with a strong emphasis on performance, scalability, and long-term reliability.
            </p>

          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Role", value: "Software Engineer" },
              { label: "Experience", value: "2.5+ Years" },
              { label: "Stack", value: "MERN Stack" },
              { label: "Focus", value: "Full Stack Development" },
              { label: "Work Mode", value: "Remote & On-site" },
              { label: "Strength", value: "Deployment & Performance" },
            ].map((item, idx) => (
              <div key={idx} className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl">
                <p className="text-zinc-500 text-sm mb-1">{item.label}</p>
                <p className="text-zinc-100 font-medium">{item.value}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
