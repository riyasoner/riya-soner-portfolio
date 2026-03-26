import { motion } from "motion/react";
import { Globe, Github } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { SectionHeading } from "./SectionHeading";
import pixAccountImage from "../../assets/projectImages/pixAccount.png";
import sura360Image from "../../assets/projectImages/sura360.png";
import grospImage from "../../assets/projectImages/grosp.png";
import qubcabImage from "../../assets/projectImages/qubcab.png";

export const Projects = () => {
    const projects = [
        {
            title: "Sura360",
            subtitle: "Service Platform",
            description: "A scalable service management platform designed to streamline service workflows and user interactions. Developed robust REST APIs, optimized backend performance, and contributed to deployment and production stability.",
            tech: ["React.js", "Node.js", "Express.js", "MySQL"],
            image: sura360Image,
            live: "https://www.sura360.com/",
            github: "#",
        },
        {
            title: "QubCab",
            subtitle: "Booking System",
            description: "A transport and booking system for managing rides, drivers, and real-time operations. Implemented complex business logic, developed booking APIs, and handled production-level fixes to ensure system reliability.",
            tech: ["React.js", "React Native", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM"],
            image: qubcabImage,
            live: "https://qubcab.com/",
            github: "#",
        },

        {
            title: "PixAccount",
            subtitle: "Accounting SaaS",
            description: "A financial management platform for handling transactions, invoices, and accounting workflows. Built scalable backend APIs, optimized database queries, and ensured high performance in production environments.",
            tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Sequelize ORM"],
            image: pixAccountImage,
            live: "https://pixaccount.com/",
            github: "#",
        },
        {
            title: "Grosp",
            subtitle: "Platform System",
            description: "A scalable platform with structured backend architecture focused on performance and maintainability. Developed backend modules, designed efficient database integrations, and improved overall system scalability.",
            tech: ["React.js", "React Native", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM"],
            image: grospImage,
            live: "https://grosp.in/",
            github: "#",
        },
    ];

    return (
        <section id="projects" className="py-24 bg-zinc-950">
            <div className="container mx-auto px-6">
                <SectionHeading
                    title="Featured Projects"
                    subtitle="Production-level applications demonstrating strong engineering practices and real-world impact."
                />

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-all flex flex-col"
                        >
                            <div className="aspect-video relative overflow-hidden">
                                <ImageWithFallback
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-8 flex-1 flex flex-col">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map((tag) => (
                                        <span key={tag} className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 bg-zinc-800 px-2 py-1 rounded">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="mb-3">
                                    <h3 className="text-2xl font-bold text-zinc-100 group-hover:text-blue-400 transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-zinc-500 text-sm font-medium">{project.subtitle}</p>
                                </div>
                                <p className="text-zinc-400 text-sm leading-relaxed mb-8 flex-1">
                                    {project.description}
                                </p>
                                <div className="flex items-center gap-6">
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm font-bold text-zinc-100 hover:text-blue-400 transition-all"
                                    >
                                        <Globe size={18} /> Live Demo
                                    </a>
                                    {/* {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-bold text-zinc-400 hover:text-zinc-100 transition-all"
                                        >
                                            <Github size={18} /> GitHub
                                        </a>
                                    )} */}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
