import type { Variants } from "framer-motion";

import { motion } from "../lib/motion";
import experiences from "../json/ExperienceContent.json";

const rowVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const ExperienceCard = ({
    exp,
    index,
}: {
    exp: (typeof experiences)[0];
    index: number;
}) => {
    const number = String(index + 1).padStart(2, "0");
    const isCurrent = exp.period.toLowerCase().includes("present");

    return (
        <motion.li
            variants={rowVariants}
            className="group border-b border-white/10 last:border-b-0"
        >
            <div className="grid grid-cols-[2.5rem_1fr] gap-x-4 py-8 sm:grid-cols-[3rem_1fr] sm:gap-x-6 sm:py-10">
                {/* Nomor */}
                <div className="pt-0.5 ">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-lime-950 text-[11px] font-semibold tabular-nums text-white/40 transition-colors duration-300 group-hover:border-lime-400/50 group-hover:text-lime-300">
                        {number}
                    </span>
                </div>

                {/* Konten */}
                <div className="min-w-0">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                        <div className="min-w-0 text-start">
                            <h3 className="text-2xl font-semibold leading-tight text-white transition-colors duration-300 group-hover:text-lime-400 sm:text-3xl">
                                {exp.role}
                            </h3>

                            <p className="mt-1 text-sm text-white/45">
                                <span className="font-medium text-white/75">{exp.company}</span>
                                <span className="px-1.5 text-white/25">/</span>
                                {exp.type}
                            </p>
                        </div>

                        <span className="mt-1 flex shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] tabular-nums text-white/35 sm:mt-0 sm:text-[11px]">
                            {isCurrent && (
                                <span className="relative flex h-1.5 w-1.5">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-60" />
                                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime-400" />
                                </span>
                            )}
                            {exp.period}
                        </span>
                    </div>

                    <p className="mt-4 max-w-2xl text-start text-sm leading-relaxed text-white/50 sm:text-base">
                        {exp.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                            <li
                                key={tag}
                                className="rounded-full border border-white/10 bg-white/2 px-2.5 py-1 text-[11px] font-medium text-white/45 transition-colors duration-300 group-hover:border-lime-400/20 group-hover:text-lime-300/80"
                            >
                                {tag}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.li>
    );
};

export default ExperienceCard;