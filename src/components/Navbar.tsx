import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import type { Variants } from "framer-motion";

import { motion } from "../lib/motion";
import MenuOverlay from "./MenuOverlay";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = useCallback(() => setMenuOpen(false), []);

    return (
        <>
            <motion.nav
                className="z-110 fixed top-0 bg-[#161f13]/80 backdrop-blur-2xl flex w-full items-center justify-center py-3 sm:py-4"
                variants={navbarVariants}
                initial="offscreen"
                whileInView="onscreen"
            >
                <div className="flex w-[90vw] items-center justify-between">
                    <Link to="/" onClick={closeMenu} className="flex items-center justify-center">
                        <h2 className="italianno text-xl font-bold italic sm:text-2xl">
                            <span className="text-gray-300">Jaki</span>Dev
                            <span className="text-lime-900">.</span>
                        </h2>
                    </Link>

                    <div className="flex items-center justify-center gap-2 sm:gap-4">
                        <Link
                            to="/#contact"
                            onClick={closeMenu}
                            aria-hidden={menuOpen}
                            tabIndex={menuOpen ? -1 : undefined}
                            className={`hidden items-center gap-2 bg-lime-900 px-5 py-2 font-medium transition-opacity duration-200 sm:flex lg:px-8 ${
                                menuOpen ? "pointer-events-none invisible" : ""
                            }`}
                        >
                            Let's Talk <i className="ri-chat-3-line"></i>
                        </Link>

                        <button
                            type="button"
                            onClick={() => setMenuOpen((previous) => !previous)}
                            aria-expanded={menuOpen}
                            aria-controls="main-menu"
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/5 sm:h-14 sm:w-14"
                        >
                            <span className="relative flex h-3 w-6 flex-col justify-between">
                                <motion.span
                                    className="h-0.5 w-full rounded-full bg-white"
                                    animate={menuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                />
                                <motion.span
                                    className="h-0.5 w-full rounded-full bg-white"
                                    animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                                    transition={{ duration: 0.2 }}
                                />
                                <motion.span
                                    className="h-0.5 w-full rounded-full bg-white"
                                    animate={menuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                />
                            </span>
                        </button>
                    </div>
                </div>
            </motion.nav>

            <MenuOverlay open={menuOpen} onClose={closeMenu} />
        </>
    );
};

export default Navbar;

const navbarVariants: Variants = {
    offscreen: {
        y: -10,
        opacity: 0,
    },
    onscreen: {
        y: 0,
        opacity: 1,
        transition: {
            type: "spring",
            duration: 2,
        },
    },
};