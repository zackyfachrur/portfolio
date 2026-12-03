import { useRef } from "react";
import type { Variants } from "framer-motion";

import ExperienceCard from "../components/ExperienceCard";
import experiences from "../json/ExperienceContent.json";
import { motion, useReducedMotion, useScroll, useTransform } from "../lib/motion";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const headerVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const lineVariants: Variants = {
    hidden: { y: "110%" },
    show: { y: "0%", transition: { duration: 0.9, ease: EASE_OUT } },
};

const fadeVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

const listVariants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};

const ExperienceSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();

    // Parallax teks latar: hanya bergerak selama section melewati viewport.
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });
    const parallaxY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

    // Progres rail: 0 saat list masuk, 1 saat list hampir selesai.
    const { scrollYProgress: listProgress } = useScroll({
        target: listRef,
        offset: ["start 80%", "end 55%"],
    });

    const total = String(experiences.length).padStart(2, "0");

    return (
        <section
            ref={sectionRef}
            id="experience"
            className="relative mt-20 overflow-hidden border-y border-white/5 bg-lime-950 sm:mt-24"
        >
            {/* Latar statis: dua radial gradient, tanpa filter. */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage:
                        "radial-gradient(70% 55% at 85% 0%, rgba(163, 230, 53, 0.10), transparent 70%), radial-gradient(50% 45% at 5% 100%, rgba(77, 124, 15, 0.16), transparent 70%)",
                }}
            />

            <motion.div
                aria-hidden
                style={reduceMotion ? undefined : { y: parallaxY }}
                className="pointer-events-none absolute -right-2 -top-6 select-none text-[9rem] font-black leading-none text-white/3 sm:text-[14rem] lg:right-4 lg:text-[18rem]"
            >
                EXP
            </motion.div>

            <div className="relative mx-auto w-[90vw]  py-16 sm:py-24">
                {/* Header */}
                <motion.div
                    variants={headerVariants}
                    initial={reduceMotion ? false : "hidden"}
                    whileInView="show"
                    viewport={{ once: true, amount: 0.4 }}
                >
                    <motion.div
                        variants={fadeVariants}
                        className="flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] sm:text-[11px]"
                    >
                        <span className="flex items-center gap-2 text-lime-300">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400" />
                            </span>
                            Experience / {total}
                        </span>

                        <span className="text-white/35">{experiences.length} roles · 2024 — present</span>
                    </motion.div>

                    <h2 className="mt-6 text-start text-4xl font-semibold leading-[1.02] tracking-tight text-white sm:mt-8 sm:text-6xl md:text-7xl lg:text-8xl">
                        <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                            <motion.span variants={lineVariants} className="block">
                                Where I've
                            </motion.span>
                        </span>
                        <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                            <motion.span variants={lineVariants} className="block text-lime-400">
                                worked.
                            </motion.span>
                        </span>
                    </h2>

                    <motion.p
                        variants={fadeVariants}
                        className="mt-4 max-w-xl text-start text-sm leading-relaxed text-white/45 sm:text-base"
                    >
                        From freelance launches to production systems used every day — the roles and
                        teams behind the work.
                    </motion.p>
                </motion.div>

                {/* Rail vertikal + list */}
                <div ref={listRef} className="relative mt-10 sm:mt-14">
                    {/* rail statis */}
                    <span
                        aria-hidden
                        className="pointer-events-none absolute left-4 top-0 h-full w-px bg-white/10"
                    />

                    {/* rail progres: tumbuh dari atas ke bawah */}
                    <motion.span
                        aria-hidden
                        style={{ scaleY: reduceMotion ? 1 : listProgress }}
                        className="pointer-events-none absolute left-4 top-0 h-full w-px origin-top bg-lime-400/70"
                    />

                    <motion.ol
                        variants={listVariants}
                        initial={reduceMotion ? false : "hidden"}
                        whileInView="show"
                        viewport={{ once: true, amount: 0.15 }}
                        className="flex flex-col"
                    >
                        {experiences.map((exp, index) => (
                            <ExperienceCard key={exp.id} exp={exp} index={index} />
                        ))}
                    </motion.ol>
                </div>

                {/* CTA */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: EASE_OUT }}
                    className="mt-10 flex flex-col items-start gap-4 sm:mt-14 sm:flex-row sm:items-center sm:justify-between"
                >
                    <p className="max-w-md text-start text-sm text-white/40">
                        Want the full timeline, stack breakdown, and references?
                    </p>

                    <a
                        href="https://wa.me/+6287703577988"
                        target="_blank"
                        className="group inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-5 py-2.5 text-sm font-medium text-lime-300 transition-colors duration-300 hover:bg-lime-400 hover:text-lime-950"
                    >
                        Let's talk
                        <i className="ri-arrow-right-line transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default ExperienceSection;