import { useEffect } from "react";
import { Link } from "react-router-dom";
import type { Variants } from "framer-motion";
import { useLenis } from "lenis/react";

import { AnimatePresence, motion } from "../lib/motion";

type MenuOverlayProps = {
    open: boolean;
    onClose: () => void;
};

const menuItems = [
    { label: "Home", href: "/#home-section", number: "01" },
    { label: "Services", href: "/#services", number: "02" },
    { label: "Experience", href: "/#experience", number: "03" },
    { label: "Projects", href: "/#project-section", number: "04" },
    { label: "Contact", href: "/#contact", number: "05" },
];

const socials = [
    { label: "Github", href: "https://github.com/zackyfachrur", icon: "ri-github-fill" },
    { label: "LinkedIn", href: "https://linkedin.com/in/mzackyfa", icon: "ri-linkedin-fill" },
    { label: "Email", href: "mailto:mochzackyfa@gmail.com", icon: "ri-mail-line" },
];

const listVariants: Variants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.06, delayChildren: 0.25 },
    },
};

const itemVariants: Variants = {
    hidden: { y: 40, opacity: 0 },
    show: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
};

const MenuOverlay = ({ open, onClose }: MenuOverlayProps) => {
    const lenis = useLenis();

    useEffect(() => {
        if (!open) {
            return;
        }

        lenis?.stop();
        document.body.style.overflow = "hidden";

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            lenis?.start();
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [open, lenis, onClose]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    id="main-menu"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Main navigation"
                    initial={{ y: "-100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-0 z-[100] overflow-y-auto bg-[#0d120a]"
                >
                    {/* Glow dekoratif */}
                    <motion.div
                        aria-hidden
                        className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-lime-500/20 blur-3xl"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25] }}
                        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* Watermark */}
                    <span
                        aria-hidden
                        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none text-[28vw] font-bold italic leading-none text-white/[0.03]"
                    >
                        MENU
                    </span>

                    <div className="relative mx-auto flex min-h-full w-[90vw] max-w-6xl flex-col justify-between pb-10 pt-28 sm:pt-32">
                        <motion.ul
                            variants={listVariants}
                            initial="hidden"
                            animate="show"
                            className="flex flex-col"
                        >
                            {menuItems.map((item) => (
                                <motion.li
                                    key={item.label}
                                    variants={itemVariants}
                                    className="border-b border-white/10"
                                >
                                    <motion.div
                                        whileHover={{ x: 10 }}
                                        transition={{ type: "spring", stiffness: 260, damping: 24 }}
                                    >
                                        <Link
                                            to={item.href}
                                            onClick={onClose}
                                            className="group flex items-center justify-between gap-4 py-4 sm:py-5"
                                        >
                                            <span className="flex items-baseline gap-3 sm:gap-6">
                                                <span className="text-[11px] font-medium tabular-nums text-lime-500 sm:text-sm">
                                                    {item.number}
                                                </span>
                                                <span className="text-4xl font-medium leading-none text-white transition-colors duration-300 group-hover:text-lime-400 sm:text-5xl lg:text-6xl">
                                                    {item.label}
                                                </span>
                                            </span>

                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all duration-300 group-hover:border-lime-400 group-hover:bg-lime-400 group-hover:text-lime-950 sm:h-12 sm:w-12">
                                                <i className="ri-arrow-right-up-line text-lg" />
                                            </span>
                                        </Link>
                                    </motion.div>
                                </motion.li>
                            ))}
                        </motion.ul>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
                            className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div className="flex flex-col gap-1 text-start">
                                <span className="text-[11px] font-medium uppercase tracking-widest text-gray-500">
                                    Get in touch
                                </span>
                                <a
                                    href="mailto:mochzackyfa@gmail.com"
                                    className="text-sm text-gray-300 transition-colors hover:text-lime-400 sm:text-base"
                                >
                                    mochzackyfa@gmail.com
                                </a>
                            </div>

                            <div className="flex gap-2 sm:gap-3">
                                {socials.map((social) => (
                                    <motion.a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        whileHover={{ y: -4, backgroundColor: "#a3e635", color: "#1a2e05" }}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300"
                                    >
                                        <i className={social.icon} />
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default MenuOverlay;