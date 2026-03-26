import { motion } from "motion/react";
import { Layout, Server, Database, Terminal, Layers } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

export const Skills = () => {
  const skillGroups = [
    {
      title: "Frontend",
      icon: <Layout size={20} className="text-blue-500" />,
      skills: ["React.js", "Bootstrap", "Tailwind CSS", "Responsive UI Development"]
    },
    {
      title: "Backend",
      icon: <Server size={20} className="text-emerald-500" />,
      skills: ["Node.js", "Express.js", "NestJS", "REST API Development", "JWT Authentication", "Socket.io (Real-time)"]
    },
    {
      title: "Database",
      icon: <Database size={20} className="text-amber-500" />,
      skills: ["MongoDB", "PostgreSQL", "MySQL", "Sequelize ORM", "Prisma ORM", "Aggregation & Query Optimization"]
    },
    {
      title: "DevOps & Infrastructure",
      icon: <Terminal size={20} className="text-purple-500" />,
      skills: ["Git, GitHub", "GitLab, Bitbucket", "AWS (EC2, basic services)", "Docker", "CI/CD Pipelines & Automation", "Nginx Configuration", "Deployment Automation Scripts", "Server Hardening (Basic Security)", "Hostinger Deployment"]
    },
    {
      title: "Integrations & Services",
      icon: <Layers size={20} className="text-cyan-500" />,
      skills: ["Firebase (Auth, Firestore)", "Razorpay Integration", "Cashfree Payment Gateway", "Third-party API Integration"]
    },
    {
      title: "Core Expertise",
      icon: <Layers size={20} className="text-pink-500" />,
      skills: ["Microservices Architecture", "System Design Basics", "Authentication & Authorization", "Deployment & Server Management", "Performance Optimization", "Database Query Optimization", "Scalable Application Development", "Debugging & Production Issue Handling"]
    }
  ];

  return (
    <section id="skills" className="py-24 border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Technical Skills"
          subtitle="Experienced in full-stack development, cloud infrastructure, and building scalable production-ready systems."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-zinc-900/40 border border-zinc-800/60 rounded-2xl hover:border-zinc-700 transition-colors group"
            >
              <div className="mb-6 inline-flex items-center justify-center p-3 bg-zinc-800 rounded-xl group-hover:scale-110 transition-transform">
                {group.icon}
              </div>

              <h3 className="text-xl font-bold text-zinc-100 mb-4">{group.title}</h3>

              <ul className="space-y-3">
                {group.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center gap-2 text-zinc-400 text-sm">
                    <div className="w-1.5 h-1.5 bg-zinc-700 rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
