import { useRef, useState } from "react";
import type { MouseEvent } from "react";

import { motion, useMotionValue, useReducedMotion, useSpring } from "../lib/motion";

type Service = {
    title: string;
    description: string;
    image: string;
    /** true untuk gambar dengan background transparan (mockup HP). */
    contain?: boolean;
};

const services: Service[] = [
    {
        title: "Web Development",
        description:
            "I help UMKM business to establish a strong online presence with modern, responsive websites.",
        image: "/assets/images/services/web-development.jpg",
    },
    {
        title: "Mobile Development",
        description: "I help Startup to build scalable and efficient software solutions.",
        image: "/assets/images/services/mobile-development.png",
        contain: true,
    },
    {
        title: "AI Integration",
        description:
            "I help businesses integrate AI technologies into their operations for enhanced efficiency and innovation.",
        image: "/assets/images/services/ai-integration.jpg",
    },
    {
        title: "Websites Application",
        description:
            "I help businesses create dynamic and user-friendly websites that drive engagement and conversions.",
        image: "/assets/images/services/websites-application.jpg",
    },
];

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* Kartu preview lebarnya w-80 (320px). Nilai setengahnya dipakai untuk
 * membatasi posisi agar kartu tidak keluar dari area daftar layanan. */
const PREVIEW_HALF_WIDTH = 160;
const PREVIEW_HALF_HEIGHT = 126;

const ServiceSection = () => {
    const listRef = useRef<HTMLUListElement>(null);
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [previewIndex, setPreviewIndex] = useState(0);
    const reduceMotion = useReducedMotion();

    const pointerX = useMotionValue(0);
    const pointerY = useMotionValue(0);
    const x = useSpring(pointerX, { stiffness: 220, damping: 26, mass: 0.4 });
    const y = useSpring(pointerY, { stiffness: 220, damping: 26, mass: 0.4 });

    const preview = services[previewIndex];

    const movePreview = (event: MouseEvent<HTMLElement>) => {
        const rect = listRef.current?.getBoundingClientRect();
        if (!rect) {
            return;
        }

        const nextX = Math.min(
            Math.max(event.clientX - rect.left, PREVIEW_HALF_WIDTH),
            rect.width - PREVIEW_HALF_WIDTH,
        );
        const nextY = Math.min(
            Math.max(event.clientY - rect.top, PREVIEW_HALF_HEIGHT),
            rect.height - PREVIEW_HALF_HEIGHT,
        );

        // Saat preview pertama kali muncul, posisi langsung dilompatkan
        // supaya tidak meluncur dari pojok kiri atas.
        if (activeIndex === null) {
            x.jump(nextX);
            y.jump(nextY);
        }

        pointerX.set(nextX);
        pointerY.set(nextY);
    };

    return (
        <section id="services" className="mt-20 flex justify-center sm:mt-24">
            <div className="w-[90vw]">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE_OUT }}
                    className="flex flex-col gap-4 text-start"
                >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-lime-400">
                        Services / {String(services.length).padStart(2, "0")}
                    </span>
                    <h2 className="text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-8xl">
                        Selected Services
                    </h2>
                    <p className="max-w-2xl text-sm font-medium text-gray-400 sm:text-base">
                        I help brands, startup, and teams turn ideas into digital solutions.
                    </p>
                </motion.div>

                <div className="relative mt-12 sm:mt-16 lg:mt-24">
                    <ul
                        ref={listRef}
                        onMouseMove={movePreview}
                        onMouseLeave={() => setActiveIndex(null)}
                        className="flex flex-col border-t border-white/10"
                    >
                        {services.map((service, index) => (
                            <li
                                key={service.title}
                                onMouseEnter={(event) => {
                                    movePreview(event);
                                    setActiveIndex(index);
                                    setPreviewIndex(index);
                                }}
                                className={`group relative border-b border-white/10 transition-opacity duration-300 ${
                                    activeIndex !== null && activeIndex !== index
                                        ? "lg:opacity-35"
                                        : ""
                                }`}
                            >
                                <div className="flex flex-col gap-3 rounded-lg px-2 py-8 transition-colors duration-300 group-hover:bg-white/[0.04] sm:px-3 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:py-12">
                                    <div className="flex items-baseline gap-4 sm:items-center sm:gap-8 lg:gap-16 xl:gap-24">
                                        <span className="text-xs tabular-nums text-gray-500 transition-colors duration-300 group-hover:text-lime-400 sm:text-sm">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <h3 className="text-start text-2xl font-bold text-white transition-colors duration-300 group-hover:text-lime-400 sm:text-3xl lg:text-4xl">
                                            {service.title}
                                        </h3>
                                    </div>

                                    <div className="flex items-center justify-between gap-6 lg:max-w-md">
                                        <p className="max-w-xl text-start text-sm leading-relaxed text-gray-400 transition-colors duration-300 group-hover:text-gray-300 sm:text-base">
                                            {service.description}
                                        </p>
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 group-hover:border-lime-400/40 group-hover:bg-lime-400 group-hover:text-lime-950">
                                            <i className="ri-arrow-right-up-line" />
                                        </span>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>

                    {/* Preview mengikuti cursor. Hanya untuk perangkat dengan hover
                        (lg ke atas) dan dimatikan saat pengguna minta reduce motion. */}
                    {!reduceMotion && (
                        <motion.div
                            aria-hidden="true"
                            style={{ x, y }}
                            animate={{
                                opacity: activeIndex === null ? 0 : 1,
                                scale: activeIndex === null ? 0.92 : 1,
                            }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="pointer-events-none absolute left-0 top-0 z-20 hidden w-80 lg:block"
                        >
                            <div className="-translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/15 bg-lime-950 shadow-2xl shadow-black/50">
                                <img
                                    src={preview.image}
                                    alt=""
                                    loading="lazy"
                                    decoding="async"
                                    className={`aspect-3/2 w-full ${
                                        preview.contain
                                            ? "bg-lime-900/30 object-contain p-4"
                                            : "object-cover"
                                    }`}
                                />
                                <div className="flex items-center justify-between gap-3 border-t border-white/10 px-3 py-2">
                                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-lime-300">
                                        Preview
                                    </span>
                                    <span className="truncate text-[10px] text-white/50">
                                        {preview.title}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ServiceSection;