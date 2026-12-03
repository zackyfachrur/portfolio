import { Link } from "react-router-dom";

import { motion } from "../lib/motion";
import { projects } from "../constants/projects";
import type { Project } from "../types/project";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ProjectSection = () => {
    return (
        <section
            id="project-section"
            className="relative mt-24 flex flex-col items-center justify-center pb-12"
        >
            <div className="relative flex w-[90vw] flex-col">
                {/* Header */}
                <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between gap-4">
                        <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-lime-400">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400" />
                            </span>
                            Selected Work
                        </span>

                        <span className="text-xs font-medium tabular-nums text-gray-500">
                            {String(projects.length).padStart(2, "0")} Projects
                        </span>
                    </div>

                    <div className="overflow-hidden text-start">
                        <motion.h2
                            initial={{ y: "110%" }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.8, ease: EASE_OUT }}
                            className="text-3xl font-medium leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
                        >
                            Recent already projects
                        </motion.h2>
                    </div>

                    <p className="max-w-xl text-start text-sm font-medium text-gray-400 sm:text-base">
                        We move forward with a focus on innovation and excellence.
                    </p>

                    <div className="h-px w-full bg-white/10" />
                </div>

                {/* Grid project */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT }}
                    className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:mt-20"
                >
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
    const number = String(index + 1).padStart(2, "0");

    return (
        <article className="group relative flex flex-col transition-transform duration-300 ease-out hover:-translate-y-1.5">
            <div className="flex flex-col">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-colors duration-300 group-hover:border-lime-400/40">
                    <Link to={`/project/${project.slug}`}>
                        <img
                            src={project.images[0]}
                            alt={`${project.name} Project`}
                            loading="lazy"
                            className="aspect-4/3 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                        />
                    </Link>

                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-semibold tabular-nums text-white/70">
                        {number}
                    </span>

                    <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-lime-400 text-lg text-lime-950 opacity-0 scale-75 -rotate-30 transition-all duration-300 ease-out group-hover:rotate-0 group-hover:scale-100 group-hover:opacity-100">
                        <i className="ri-arrow-right-up-line" />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 hidden translate-y-3 items-center justify-between gap-3 p-4 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-lime-300">
                            See project
                        </span>
                        <span className="h-px flex-1 bg-white/20" />
                        <i className="ri-arrow-right-line text-white" />
                    </div>
                </div>

                <div className="mt-4 flex flex-col gap-2 text-start">
                    <div className="flex gap-1.5 overflow-x-auto overflow-y-hidden scrollbar-none cursor-grab">
                        {project.category.map((category) => (
                            <span
                                key={category}
                               className="shrink-0 rounded-full select-none border border-lime-400/20 bg-lime-400/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-lime-300"
                            >
                                {category}
                            </span>
                        ))}
                    </div>

                    <h3 className="text-xl font-medium text-white transition-colors duration-300 group-hover:text-lime-400 sm:text-2xl">
                        {project.name}
                    </h3>

                    <p className="line-clamp-2 text-sm text-gray-400">{project.description}</p>

                    <Link to={`/project/${project.slug}`} className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 transition-colors duration-300 group-hover:text-lime-400">
                        / see project
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                        </span>
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default ProjectSection;