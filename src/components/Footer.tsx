import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

import { Avatar } from "../constants/images";

const quickLinks = [
    { label: "Introduction", to: "/#home-section" },
    { label: "Services", to: "/#services" },
    { label: "Project", to: "/#project-section" },
    { label: "Contact", to: "/#contact" },
];

const services = [
    "Web Development",
    "UI/UX Design",
    "Mobile App",
    "Consulting",
];

const contacts = [
    {
        label: "mochzackyfa@gmail.com",
        href: "mailto:mochzackyfa@gmail.com",
        icon: "ri-mail-line",
    },
    {
        label: "+62 877-0357-7988",
        href: "https://wa.me/6287703577988",
        icon: "ri-whatsapp-line",
    },
];

const socials = [
    { label: "Github", href: "https://github.com/zackyfachrur", icon: "ri-github-fill" },
    { label: "LinkedIn", href: "https://linkedin.com/in/mzackyfa", icon: "ri-linkedin-fill" },
];

/*
 * Background footer dibuat statis memakai radial gradient.
 * Sebelumnya ada 4 blob blur yang dianimasikan terus-menerus lewat JS,
 * dan itu mahal untuk GPU/CPU perangkat lemah karena footer selalu ter-mount.
 */
const footerBackdrop = {
    backgroundImage: [
        "radial-gradient(60% 50% at 10% 0%, rgba(163, 230, 53, 0.16), transparent 70%)",
        "radial-gradient(50% 60% at 92% 88%, rgba(132, 204, 22, 0.12), transparent 70%)",
        "linear-gradient(to bottom, #1a2e05, #365314, #1a2e05)",
    ].join(", "),
};

const Footer = () => {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!email) {
            return;
        }

        setSubscribed(true);
        setEmail("");

        window.setTimeout(() => setSubscribed(false), 3000);
    };

    return (
        <footer
            id="contact"
            style={footerBackdrop}
            className="relative mt-8 overflow-hidden bg-lime-950 pb-12 sm:pb-16"
        >
            {/* CTA */}
            <div className="relative px-4 py-16 sm:py-20 md:py-28">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
                >
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-gray-300 sm:mb-6 sm:px-4 sm:text-xs">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400" />
                        </span>
                        Available for New Project
                    </div>

                    <h2 className="text-2xl font-bold uppercase tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
                        Have a project in{" "}
                        <span className="bg-linear-to-r from-lime-300 to-lime-500 bg-clip-text text-transparent">
                            mind?
                        </span>
                    </h2>

                    <p className="mt-3 max-w-xl text-xs text-gray-400 sm:mt-4 sm:text-sm md:text-base">
                        Together, we can create something clear and impactful. Let's collaborate
                        to bring our ideas to life in a way that resonates with everyone.
                    </p>

                    <a
                        href="https://wa.me/+6287703577988"
                        target="_blank"
                        className="group mt-6 inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-2.5 text-xs font-semibold text-lime-950 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 sm:mt-8 sm:px-6 sm:py-3 sm:text-sm"
                    >
                        <span>Contact Me</span>
                        <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            ↗
                        </span>
                    </a>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-10 sm:gap-3">
                        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-3 text-[11px] font-medium text-gray-200 sm:pr-4 sm:text-xs">
                            <img
                                src={Avatar}
                                alt="Jaki Dev"
                                className="h-6 w-6 rounded-full object-cover"
                            />
                            Jaki Dev
                        </div>

                        {socials.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-gray-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime-400/50 hover:text-lime-300 sm:px-4 sm:text-xs"
                            >
                                <i className={social.icon} />
                                {social.label}
                            </a>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Brand + panel */}
            <div className="relative z-10 flex flex-col items-center justify-center px-4">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="italianno text-[3.5rem] font-bold italic leading-none sm:text-[6rem] md:text-[8rem] lg:text-[10rem]"
                >
                    <span className="bg-linear-to-r from-gray-200 to-gray-400 bg-clip-text text-transparent">
                        Jaki
                    </span>
                    <span className="bg-linear-to-r from-lime-300 to-lime-500 bg-clip-text text-transparent">
                        Dev
                    </span>
                    <span className="text-lime-700">.</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mt-6 grid w-full max-w-7xl grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-white/5 px-5 py-8 sm:grid-cols-2 sm:gap-10 sm:px-8 lg:grid-cols-4 lg:gap-6 lg:px-12"
                >
                    <div className="flex flex-col text-start sm:col-span-1">
                        <h3 className="text-lg font-semibold text-white sm:text-xl">JakiDev</h3>
                        <p className="py-2 text-sm font-medium text-gray-400">
                            Thank you for visiting this portfolio website. Connect with me on
                            LinkedIn, Github and Others.
                        </p>

                        <div className="mt-3 flex gap-3">
                            {socials.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-lime-800/60 text-gray-200 transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:bg-lime-400 hover:text-lime-950 active:scale-95 sm:h-9 sm:w-9 text-sm"
                                >
                                    <i className={social.icon} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col text-start">
                        <h3 className="text-lg font-semibold text-white sm:text-xl">Quick Links</h3>
                        <ul className="flex flex-col gap-1 py-2 text-sm font-medium text-gray-400 sm:text-base">
                            {quickLinks.map((link) => (
                                <li key={link.label} className="w-fit">
                                    <Link
                                        to={link.to}
                                        className="inline-block text-sm transition-all duration-200 hover:translate-x-1.5 hover:text-lime-400"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col text-start">
                        <h3 className="text-lg font-semibold text-white sm:text-xl">Services</h3>
                        <ul className="flex flex-col gap-1 py-2 text-sm font-medium text-gray-400 sm:text-base">
                            {services.map((service) => (
                                <li
                                    key={service}
                                    className="w-fit transition-al text-sm duration-200 hover:translate-x-1.5 hover:text-lime-400"
                                >
                                    {service}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col text-start sm:col-span-2 lg:col-span-1">
                        <h3 className="text-lg font-semibold text-white sm:text-xl">Contact</h3>

                        <ul className="flex flex-col gap-2 py-2 text-sm font-medium text-gray-400 sm:text-base">
                            {contacts.map((contact) => (
                                <li key={contact.label}>
                                    <a
                                        href={contact.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex w-fit flex-row text-sm items-center gap-2 break-all transition-all duration-200 hover:translate-x-1.5 hover:text-lime-400"
                                    >
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime-800/50">
                                            <i className={contact.icon} />
                                        </span>
                                        {contact.label}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <form onSubmit={handleSubscribe} className="mt-2 flex flex-col gap-2">
                            <p className="text-sm font-medium text-gray-400">Subscribe to updates</p>

                            <div className="flex overflow-hidden rounded-full border border-white/10 bg-black/20">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="Your email"
                                    className="w-full min-w-0 bg-transparent px-4 py-2 text-sm text-gray-200 placeholder:text-gray-500 focus:outline-none"
                                />
                                <button
                                    type="submit"
                                    aria-label="Subscribe"
                                    className="flex shrink-0 items-center justify-center px-4 text-gray-200 transition-colors duration-200 hover:bg-lime-400 hover:text-lime-950 active:scale-90"
                                >
                                    <i className="ri-send-plane-fill" />
                                </button>
                            </div>

                            {subscribed && (
                                <p className="text-xs text-lime-400">Thanks for subscribing! 🎉</p>
                            )}
                        </form>
                    </div>
                </motion.div>

                <div className="mt-8 flex w-full max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-gray-500 sm:flex-row sm:text-sm">
                    <p>© {new Date().getFullYear()} JakiDev. All rights reserved.</p>
                    <div className="flex gap-4">
                        <span className="cursor-pointer transition-colors hover:text-lime-400">
                            Privacy Policy
                        </span>
                        <span className="cursor-pointer transition-colors hover:text-lime-400">
                            Terms of Service
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;