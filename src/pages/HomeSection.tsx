import type { MouseEvent } from "react";
import type { Variants } from "framer-motion";

import { Avatar } from "../constants/images";
import { motion, useMotionValue, useReducedMotion, useSpring } from "../lib/motion";
import { projects } from "../constants/projects";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const containerVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
};

const lineVariants: Variants = {
    hidden: { y: "110%" },
    show: { y: "0%", transition: { duration: 0.9, ease: EASE_OUT } },
};

const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

const TILT_SPRING = { stiffness: 180, damping: 20, mass: 0.4 };
const TILT_RANGE = 14; // total -7° .. +7°

const socials = [
    { label: "WhatsApp", href: "https://wa.me/6287703577988", icon: "ri-whatsapp-line" },
    { label: "LinkedIn", href: "https://linkedin.com/in/mzackyfa", icon: "ri-linkedin-fill" },
    { label: "Github", href: "https://github.com/zackyfachrur", icon: "ri-github-fill" },
];

const marqueeItems = [
    "Software Solutions",
    "Digitalization",
    "Custom Software",
    "E-commerce",
    "Mobile Apps",
    "Web Development",
];

// Empat salinan supaya track selalu lebih lebar dari viewport,
// dan translate -50% tetap mendarat di titik yang identik.
const MARQUEE_COPIES = [0, 1, 2, 3];

const HomeSection = () => {
    const reduceMotion = useReducedMotion();
    const totalShipped = projects.length;

    const tiltX = useMotionValue(0);
    const tiltY = useMotionValue(0);
    const rotateX = useSpring(tiltX, TILT_SPRING);
    const rotateY = useSpring(tiltY, TILT_SPRING);

    const handleTilt = (event: MouseEvent<HTMLDivElement>) => {
        if (reduceMotion) return;

        const rect = event.currentTarget.getBoundingClientRect();
        const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
        const offsetY = (event.clientY - rect.top) / rect.height - 0.5;

        tiltY.set(offsetX * TILT_RANGE);
        tiltX.set(-offsetY * TILT_RANGE);
    };

    const resetTilt = () => {
        tiltX.set(0);
        tiltY.set(0);
    };

    return (
        <section id="home-section" className="relative mt-14 w-full overflow-hidden">
            {/* Latar statis: dua radial gradient, tanpa elemen blur. */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                    backgroundImage:
                        "radial-gradient(60% 45% at 10% 0%, rgba(163, 230, 53, 0.14), transparent 70%), radial-gradient(50% 40% at 95% 15%, rgba(77, 124, 15, 0.18), transparent 70%)",
                }}
            />

            <motion.div
                variants={containerVariants}
                initial={reduceMotion ? false : "hidden"}
                animate="show"
                className="mx-auto flex w-[90vw] max-w-7xl flex-col pt-8 sm:pt-12 lg:pt-14 text-start"
            >
                {/* Meta bar */}
                <motion.div
                    variants={fadeUpVariants}
                    className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 text-[10px] font-semibold uppercase tracking-[0.22em] sm:text-[11px]"
                >
                    <span className="flex items-center gap-2 text-lime-300">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400" />
                        </span>
                        Available for work
                    </span>

                    <span className="flex items-center gap-3 text-white/40">
                        <span>Portfolio — 2026</span>
                        <span className="h-3 w-px bg-white/15" />
                        <span>Based in Indonesia</span>
                    </span>
                </motion.div>

                {/* Hero */}
                <div className="grid grid-cols-1 gap-10 pt-8 sm:pt-10 lg:grid-cols-12 lg:gap-12 lg:pt-14">
                    <div className="flex flex-col gap-6 lg:col-span-8">
                        <motion.span
                            variants={fadeUpVariants}
                            className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40"
                        >
                            {"<Quotes of the year>"}
                        </motion.span>

                        {/* Tiap baris dibungkus overflow-hidden; teksnya digeser 110% lalu naik.
                            Karena animasinya jalan saat mount (bukan whileInView), clipping
                            tidak pernah membuat observer salah baca. */}
                        <h1 className="text-4xl font-semibold leading-[0.98] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
                            <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                                <motion.span variants={lineVariants} className="block">
                                    Technology isn't
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                                <motion.span variants={lineVariants} className="block text-white/35">
                                    an expense
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                                <motion.span variants={lineVariants} className="block">
                                    it's an
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                                <motion.span variants={lineVariants} className="block">
                                    <span className="text-lime-400">investment.</span>
                                </motion.span>
                            </span>
                        </h1>

                        <motion.p
                            variants={fadeUpVariants}
                            className="max-w-xl text-start text-sm leading-relaxed text-white/50 sm:text-base"
                        >
                            I build fast, accessible web and mobile products — turning complex flows
                            into interfaces people actually enjoy using.
                        </motion.p>

                        <motion.ul variants={fadeUpVariants} className="flex flex-wrap gap-2">
                            {socials.map((social) => (
                                <li key={social.label}>
                                    <a
                                        href={social.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-3.5 py-1.5 text-xs font-medium text-white/60 transition-colors duration-300 hover:border-lime-400/40 hover:text-lime-300 sm:text-sm"
                                    >
                                        <i className={`${social.icon} text-sm`} />
                                        {social.label}
                                        <i className="ri-arrow-right-up-line text-[10px] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                                    </a>
                                </li>
                            ))}
                        </motion.ul>
                    </div>

                    {/* Kartu avatar: tilt mengikuti cursor, hanya 2 motion value. */}
                    <motion.div variants={fadeUpVariants} className="lg:col-span-4">
                        <div
                            onMouseMove={handleTilt}
                            onMouseLeave={resetTilt}
                            className="mx-auto w-full max-w-sm"
                            style={{ perspective: 900 }}
                        >
                            <motion.div
                                style={reduceMotion ? undefined : { rotateX, rotateY }}
                                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/4 p-5 sm:p-6"
                            >
                                <div
                                    aria-hidden
                                    className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-lime-400/10"
                                />

                                <div className="relative flex items-center justify-between">
                                    <span className="rounded-full border border-lime-400/25 bg-lime-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-lime-300">
                                        Open to collaborate
                                    </span>
                                    <i className="ri-arrow-right-up-line text-base text-lime-300" />
                                </div>

                                <img
                                    src={Avatar}
                                    alt="Avatar Mochamad Zacky Fachrur Azizi"
                                    className="relative mx-auto mt-2 w-44 object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)] sm:w-52"
                                />

                                <div className="relative mt-2 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-start">
                                    <div>
                                        <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">
                                            Experience
                                        </p>
                                        <p className="mt-0.5 text-lg font-medium text-white">2+ years</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">
                                            Projects
                                        </p>
                                        <p className="mt-0.5 text-lg font-medium text-white">0{totalShipped} shipped</p>
                                    </div>
                                </div>

                                <div className="relative mt-4 border-t border-white/10 pt-4 text-start">
                                    <p className="text-sm font-medium text-white">
                                        Mochamad Zacky Fachrur Azizi
                                    </p>
                                    <p className="text-xs text-white/40">Software Engineer</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* About */}
                <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:mt-16 sm:gap-8 sm:pt-10 lg:flex lg:flex-row lg:justify-between lg:gap-12">
                    <motion.div variants={fadeUpVariants} className="lg:col-span-4">
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-400">
                            {"<About Me>"}
                        </span>
                        <p className="mt-3 text-2xl font-medium leading-tight text-white sm:text-3xl">
                            Two years of turning ideas into shipped products.
                        </p>
                    </motion.div>

                    <motion.p
                        variants={fadeUpVariants}
                        className="max-w-2xl lg:text-end text-start text-sm leading-relaxed text-white/50 sm:text-base lg:col-span-8 lg:text-lg sm:text-start"
                    >
                        I'm a <span className="text-lime-400">Software Engineer</span>, experienced in{" "}
                        <span className="text-lime-400">web</span>,{" "}
                        <span className="text-lime-400">desktop</span>, and{" "}
                        <span className="text-lime-400">mobile</span>{" "}
                        application development, with over{" "}
                        <span className="text-lime-400">two years</span> of experience and involvement in
                        several IT projects. I adapt quickly in both team and individual work
                        environments.
                    </motion.p>
                </div>
            </motion.div>

            {/* Ticker: CSS murni, tidak ada JS yang jalan terus. */}
            <div className="mt-12 w-full overflow-hidden border-y border-white/10 py-3 sm:mt-16">
                <div className="flex w-max animate-[marquee_32s_linear_infinite] motion-reduce:animate-none">
                    {MARQUEE_COPIES.map((copy) => (
                        <ul
                            key={copy}
                            aria-hidden={copy !== 0}
                            className="flex shrink-0 items-center"
                        >
                            {marqueeItems.map((item) => (
                                <li
                                    key={`${copy}-${item}`}
                                    className="flex items-center gap-6 whitespace-nowrap pr-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40 sm:text-xs"
                                >
                                    {item}
                                    <span className="h-1 w-1 rounded-full bg-lime-400/60" />
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HomeSection;