import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Variants } from "framer-motion";

import {
    AnimatePresence,
    motion,
    useReducedMotion,
    useScroll,
    useTransform,
} from "../lib/motion";
import { projects } from "../constants/projects";
import type { Project } from "../types/project";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const containerVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const lineVariants: Variants = {
    hidden: { y: "110%" },
    show: { y: "0%", transition: { duration: 0.9, ease: EASE_OUT } },
};

const fadeVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

const ProjectPreviewPage = () => {
    const { slug } = useParams();
    const project = projects.find((item) => item.slug === slug);

    if (!project) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-400">
                    404
                </span>
                <h1 className="text-3xl font-medium text-white sm:text-4xl">Project not found</h1>
                <p className="max-w-sm text-sm text-white/45">
                    The project you are looking for doesn't exist or has been moved.
                </p>
                <Link
                    to="/"
                    className="mt-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition-colors hover:border-lime-400/40 hover:text-lime-300"
                >
                    ← Back to portfolio
                </Link>
            </div>
        );
    }

    return (
        <section className="pb-4">
            <ProjectHero key={project.id} project={project} />
            <ProjectStory project={project} />
            <ProjectTechStack stacks={project.techStack} />
            <ProjectPager project={project} />
            <MoreProjects project={project} />
        </section>
    );
};

const ProjectHero = ({ project }: { project: Project }) => {
    const [activeImage, setActiveImage] = useState(0);
    const stageRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();

    // Parallax hanya aktif selama stage melewati viewport.
    const { scrollYProgress } = useScroll({
        target: stageRef,
        offset: ["start start", "end start"],
    });
    const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

    const projectIndex = projects.findIndex((item) => item.id === project.id);
    const counter = String(projectIndex + 1).padStart(2, "0");
    const total = String(projects.length).padStart(2, "0");
    const activeSource = project.images[activeImage] ?? project.images[0];

    return (
        <div className="mx-auto w-[90vw] max-w-7xl pt-24 sm:pt-28">
            <div className="flex items-center justify-between gap-4">
                <Link
                    to="/#project-section"
                    className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-lime-300"
                >
                    <span className="transition-transform duration-300 group-hover:-translate-x-1">
                        ←
                    </span>
                    All projects
                </Link>

                <span className="text-[11px] font-medium tabular-nums text-white/35">
                    {counter} / {total}
                </span>
            </div>

            <motion.div
                variants={containerVariants}
                initial={reduceMotion ? false : "hidden"}
                animate="show"
                className="mt-6 border-b border-white/10 pb-8 sm:mt-8 sm:pb-10 text-start"
            >
                <motion.span
                    variants={fadeVariants}
                    className="text-[11px] font-semibold uppercase tracking-[0.2em] text-lime-400"
                >
                    {project.category.join(" · ")}
                </motion.span>

                <h1 className="mt-3 text-2xl font-semibold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                    <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                        <motion.span variants={lineVariants} className="block">
                            {project.name}
                        </motion.span>
                    </span>
                </h1>

                <div className="mt-5 flex flex-col gap-5 sm:mt-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
                    <motion.p
                        variants={fadeVariants}
                        className="max-w-2xl text-start text-sm leading-relaxed text-white/50 sm:text-base"
                    >
                        {project.description}
                    </motion.p>

                    <motion.dl
                        variants={fadeVariants}
                        className="flex shrink-0 flex-wrap gap-x-6 gap-y-2 text-xs"
                    >
                        {[
                            { label: "Role", value: project.role },
                            { label: "Year", value: project.year },
                            { label: "Duration", value: project.duration },
                        ].map((item) => (
                            <div key={item.label} className="flex flex-col gap-0.5">
                                <dt className="text-[10px] uppercase tracking-[0.18em] text-white/30">
                                    {item.label}
                                </dt>
                                <dd className="font-medium text-white/75">{item.value}</dd>
                            </div>
                        ))}
                    </motion.dl>
                </div>
            </motion.div>

            {/* Stage gambar */}
            <div ref={stageRef} className="mt-6 sm:mt-8">
                <div className="relative overflow-hidden">
                    <div className="relative aspect-3/2">
                        <motion.div
                            style={reduceMotion ? undefined : { y: imageY }}
                            className="absolute inset-0"
                        >
                            <AnimatePresence initial={false}>
                                <motion.img
                                    key={activeSource}
                                    src={activeSource}
                                    alt={`${project.name} preview ${activeImage + 1}`}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.45, ease: EASE_OUT }}
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                            </AnimatePresence>
                        </motion.div>

                        {/* <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-black/10" /> */}

                        <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">
                            {project.category[0]}
                        </span>

                        <span className="absolute bottom-3 right-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium tabular-nums text-white/70">
                            {String(activeImage + 1).padStart(2, "0")} /{" "}
                            {String(project.images.length).padStart(2, "0")}
                        </span>
                    </div>
                </div>

                {project.images.length > 1 && (
                    <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-4 [&::-webkit-scrollbar]:hidden">
                        {project.images.map((image, imageIndex) => (
                            <button
                                key={image}
                                type="button"
                                onClick={() => setActiveImage(imageIndex)}
                                aria-label={`Tampilkan gambar ${imageIndex + 1}`}
                                aria-pressed={activeImage === imageIndex}
                                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border transition-opacity duration-300 sm:h-20 sm:w-32 ${activeImage === imageIndex
                                    ? "border-lime-400/60 opacity-100"
                                    : "border-white/10 opacity-45 hover:opacity-80"
                                    }`}
                            >
                                <img
                                    src={image}
                                    alt=""
                                    loading="lazy"
                                    className="h-full w-full object-cover"
                                />

                                {/* Satu elemen layoutId yang berpindah ke thumbnail aktif. */}
                                {activeImage === imageIndex && (
                                    <motion.span
                                        layoutId="active-project-thumb"
                                        transition={{ duration: 0.25, ease: "easeOut" }}
                                        className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-lime-300/60"
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const ProjectStory = ({ project }: { project: Project }) => {
    const storyRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: storyRef,
        offset: ["start 80%", "end 65%"],
    });
    const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

    const details = [
        { label: "Role", value: project.role },
        { label: "Duration", value: project.duration },
        { label: "Year", value: project.year },
        { label: "Client", value: project.client },
    ];

    return (
        <section className="mt-16 sm:mt-24">
            <div ref={storyRef} className="mx-auto w-[90vw] max-w-7xl">
                <div className="grid grid-cols-1 gap-10 border-t border-white/10 pt-8 sm:pt-12 lg:grid-cols-12 lg:gap-12">
                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.6, ease: EASE_OUT }}
                        className="lg:col-span-4 text-end"
                    >
                        <span className="text-[11px] text-start font-semibold uppercase tracking-[0.2em] text-lime-400">
                            Context
                        </span>

                        <dl className="mt-5 flex flex-col gap-3">
                            {details.map((detail) => (
                                <div
                                    key={detail.label}
                                    className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3"
                                >
                                    <dt className="text-[10px] uppercase tracking-[0.18em] text-white/30">
                                        {detail.label}
                                    </dt>
                                    <dd className="text-start text-sm font-medium text-white/75">
                                        {detail.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </motion.div>

                    <div className="relative lg:col-span-8 lg:pl-10">
                        {/* Garis progres: satu nilai scaleY, bukan animasi per paragraf. */}
                        <span className="absolute left-0 top-0 hidden h-full w-px bg-white/10 lg:block" />
                        <motion.span
                            style={reduceMotion ? undefined : { scaleY: progressScale }}
                            className="absolute left-0 top-0 hidden h-full w-px origin-top bg-lime-400/60 lg:block"
                        />

                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            className="flex flex-col gap-10"
                        >
                            <div className="flex flex-col gap-3 text-start">
                                <motion.span
                                    variants={fadeVariants}
                                    className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/30"
                                >
                                    01 — The Challenge
                                </motion.span>
                                <motion.p
                                    variants={fadeVariants}
                                    className="text-start text-lg font-medium leading-relaxed text-white sm:text-xl md:text-2xl"
                                >
                                    {project.challenge}
                                </motion.p>
                            </div>

                            <div className="flex flex-col gap-3 text-start">
                                <motion.span
                                    variants={fadeVariants}
                                    className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/30"
                                >
                                    02 — The Solution
                                </motion.span>
                                <motion.p
                                    variants={fadeVariants}
                                    className="text-start text-sm leading-relaxed text-white/55 sm:text-base"
                                >
                                    {project.solution}
                                </motion.p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const ProjectTechStack = ({ stacks }: { stacks: string[] }) => {
    if (stacks.length === 0) {
        return null;
    }

    return (
        <section className="mt-16 sm:mt-24">
            <div className="mx-auto w-[90vw] max-w-7xl border-t border-white/10 pt-8 sm:pt-12">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: EASE_OUT }}
                    className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between text-start"
                >
                    <div className="flex flex-col gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-lime-400">
                            Tech stack
                        </span>
                        <h2 className="text-2xl font-medium text-white sm:text-3xl">
                            Tools behind this project
                        </h2>
                    </div>
                    <span className="text-xs text-white/35">{stacks.length} technologies</span>
                </motion.div>

                <motion.ul
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="mt-8 flex flex-wrap gap-2 sm:mt-10 sm:gap-2.5 text-start"
                >
                    {stacks.map((stack) => (
                        <motion.li key={stack} variants={fadeVariants}>
                            <span className="block cursor-default rounded-full border border-white/10 bg-white/3 px-4 py-1.5 text-xs font-medium text-white/60 transition-colors duration-300 hover:border-lime-400/40 hover:bg-lime-400 hover:text-lime-950 sm:px-5 sm:py-2 sm:text-sm">
                                {stack}
                            </span>
                        </motion.li>
                    ))}
                </motion.ul>
            </div>
        </section>
    );
};

const ProjectPager = ({ project }: { project: Project }) => {
    const currentIndex = projects.findIndex((item) => item.id === project.id);
    const previous = projects[(currentIndex - 1 + projects.length) % projects.length];
    const next = projects[(currentIndex + 1) % projects.length];

    return (
        <section className="mt-16 sm:mt-24">
            <div className={`mx-auto grid w-[90vw] max-w-7xl grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2 sm:pt-12`}>
                <ProjectPagerCard project={previous} direction="previous" />
                <ProjectPagerCard project={next} direction="next" />
            </div>
        </section>
    );
};

const ProjectPagerCard = ({
    project,
    direction,
}: {
    project: Project;
    direction: "previous" | "next";
}) => {
    const isNext = direction === "next";

    return (
        <Link
            to={`/project/${project.slug}`}
            className="group relative flex min-h-40 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 p-5 transition-colors duration-300 hover:border-lime-400/40 sm:p-6"
        >
            <img
                src={project.images[0]}
                alt=""
                aria-hidden
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-20 transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-30"
            />
            <div
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-[#161f13] via-[#161f13]/85 to-[#161f13]/40"
            />

            <span className="relative text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                {isNext ? "Next project" : "Previous project"}
            </span>

            <div className={`relative flex items-end justify-between gap-4 ${isNext ? "flex-row" : "flex-row-reverse"}`}>
                <span className="text-start text-lg font-medium leading-snug text-white transition-colors duration-300 group-hover:text-lime-300 sm:text-xl">
                    {project.name}
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime-400 text-lime-950 transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                    <i className={isNext ? "ri-arrow-right-line" : "ri-arrow-left-line"} />
                </span>
            </div>
        </Link>
    );
};

const MoreProjects = ({ project }: { project: Project }) => {
    const currentIndex = projects.findIndex((item) => item.id === project.id);
    const others = Array.from(
        { length: Math.min(3, projects.length - 1) },
        (_, offset) => projects[(currentIndex + offset + 1) % projects.length],
    );

    if (others.length === 0) {
        return null;
    }

    return (
        <section className="mt-16 mb-12 sm:mt-24 sm:mb-20">
            <div className="mx-auto w-[90vw] max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: EASE_OUT }}
                    className="flex flex-col gap-2"
                >
                    <h2 className="text-start text-2xl font-medium text-white sm:text-3xl">
                        More projects
                    </h2>
                    <p className="text-start text-sm text-white/40">
                        Explore other work I've built recently.
                    </p>
                </motion.div>

                <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3">
                    {others.map((item, index) => (
                        <article key={item.id} className="group relative flex flex-col transition-transform duration-300 ease-out hover:-translate-y-1.5">
                            <div  className="flex flex-col">
                                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-colors duration-300 group-hover:border-lime-400/40">
                                    <Link to={`/project/${item.slug}`}>
                                        <img
                                            src={item.images[0]}
                                            alt={`${item.name} Project`}
                                            loading="lazy"
                                            className="aspect-4/3 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                                        />
                                    </Link>

                                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                    <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-semibold tabular-nums text-white/70">
                                        {index + 1}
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
                                        {item.category.map((category) => (
                                            <span
                                                key={category}
                                                className="shrink-0 rounded-full select-none border border-lime-400/20 bg-lime-400/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-lime-300"
                                            >
                                                {category}
                                            </span>
                                        ))}
                                    </div>

                                    <h3 className="text-xl font-medium text-white transition-colors duration-300 group-hover:text-lime-400 sm:text-2xl">
                                        {item.name}
                                    </h3>

                                    <p className="line-clamp-2 text-sm text-gray-400">{item.description}</p>

                                    <Link to={`/project/${item.slug}`} className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 transition-colors duration-300 group-hover:text-lime-400">
                                        / see project
                                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                                            →
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectPreviewPage;