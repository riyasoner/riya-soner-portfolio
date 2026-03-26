import { motion } from "motion/react";
import { SectionHeading } from "./SectionHeading";

export const Experience = () => {
  const experiences = [
    {
      role: "Executive Mern Stack Developer",
      company: "Navkar Infotech Pvt Ltd",
      period: "Oct 2025 - Present",
      achievements: [
        "Developing scalable applications using Node.js, React.js, Prisma, Sequelize, and MySQL.",
        "Designing and implementing REST APIs and integrating third-party services.",
        "Built and managed CI/CD pipelines using GitLab for automated deployments.",
        "Created automation scripts for server setup and deployment workflows.",
        "Deployed and managed applications on AWS EC2 and Hostinger."
      ],
      skills: ["MERN Stack", "CI/CD", "AWS", "Deployment Automation"]
    },
    {
      role: "Full Stack Developer",
      company: "RathanTech Pvt Ltd",
      period: "Nov 2024 - Oct 2025",
      achievements: [
        "Developed scalable web applications using Node.js and React.js.",
        "Optimized backend APIs and improved database query performance.",
        "Implemented authentication and authorization using JWT and OAuth.",
        "Deployed and managed applications on AWS and Hostinger environments."
      ],
      skills: ["Backend Development", "Authentication", "Performance Optimization"]
    },
    {
      role: "Jr MERN Stack & DevOps Developer",
      company: "Throughout Technology Pvt Ltd",
      period: "Sep 2023 - Sep 2024",
      achievements: [
        "Built web applications using Node.js and React.js.",
        "Managed deployments on AWS EC2 and handled server configurations.",
        "Developed shell scripts for deployment automation and server setup.",
        "Gained hands-on experience in DevOps practices and production environments."
      ],
      skills: ["MERN Stack", "AWS EC2", "DevOps Basics"]
    }
  ];

  return (
    <section id="experience" className="py-24 border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Experience"
          subtitle="Professional journey across multiple companies building scalable applications and managing production systems."
        />

        <div className="max-w-4xl">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l border-zinc-800 pb-10"
            >
              <div className="absolute top-0 left-0 -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-zinc-950 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
              <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-zinc-100">{exp.role}</h3>
                  <p className="text-blue-500 font-medium text-lg">{exp.company}</p>
                </div>
                <span className="text-sm font-medium text-zinc-500 bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full">{exp.period}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {exp.achievements.map((achievement, aIdx) => (
                  <li key={aIdx} className="flex items-start gap-3 text-zinc-400 leading-relaxed">
                    <div className="mt-1.5 w-1.5 h-1.5 bg-blue-500/50 rounded-full shrink-0" />
                    {achievement}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span key={skill} className="text-xs text-zinc-300 px-3 py-1 bg-zinc-800 border border-zinc-700/50 rounded-full">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
