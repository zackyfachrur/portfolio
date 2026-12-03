import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLenis } from "lenis/react";

import { motion, useReducedMotion } from "../lib/motion";

const COVER_DURATION = 0.4;
const REVEAL_DURATION = 0.5;
const HOLD_MS = 80;

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

type Phase = "idle" | "cover" | "reveal";

const RouteTransition = () => {
    const navigate = useNavigate();
    const reduceMotion = useReducedMotion();
    const lenis = useLenis();

    const [phase, setPhase] = useState<Phase>("idle");
    const phaseRef = useRef<Phase>("idle");
    const pendingHref = useRef<string | null>(null);
    const holdTimer = useRef(0);

    useEffect(() => {
        phaseRef.current = phase;
    }, [phase]);

    // Kunci scroll hanya saat tirai menutup. Saat reveal, biarkan
    // ScrollToTop/Lenis menyelesaikan scroll (termasuk hash).
    useEffect(() => {
        if (!lenis || reduceMotion) return;

        if (phase === "cover") {
            lenis.stop();
            return () => lenis.start();
        }

        lenis.start();
    }, [lenis, phase, reduceMotion]);

    useEffect(() => () => window.clearTimeout(holdTimer.current), []);

    // Intersep klik link internal yang berpindah halaman.
    // Capture phase: jalan sebelum handler Link milik React Router.
    useEffect(() => {
        if (reduceMotion) return;

        const handleClick = (event: MouseEvent) => {
            if (event.defaultPrevented || event.button !== 0) return;
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

            const target = event.target as Element | null;
            const anchor = target?.closest?.("a[href]");

            if (!(anchor instanceof HTMLAnchorElement)) return;
            if (anchor.target && anchor.target !== "_self") return;
            if (anchor.hasAttribute("download")) return;

            const url = new URL(anchor.href, window.location.href);

            if (url.origin !== window.location.origin) return;
            if (url.protocol !== "http:" && url.protocol !== "https:") return;

            // Link ke section di halaman yang sama bukan page transition.
            if (url.pathname === window.location.pathname) return;

            event.preventDefault();

            if (phaseRef.current !== "idle") return;

            pendingHref.current = url.pathname + url.search + url.hash;
            setPhase("cover");
        };

        document.addEventListener("click", handleClick, true);
        return () => document.removeEventListener("click", handleClick, true);
    }, [reduceMotion]);

    const handleComplete = () => {
        if (phase === "cover") {
            holdTimer.current = window.setTimeout(() => {
                const href = pendingHref.current;
                pendingHref.current = null;

                // Navigasi terjadi saat layar tertutup penuh.
                if (href) navigate(href);
                setPhase("reveal");
            }, HOLD_MS);
            return;
        }

        if (phase === "reveal") {
            setPhase("idle");
        }
    };

    if (reduceMotion) return null;

    return (
        <motion.div
            data-route-transition
            aria-hidden
            initial={false}
            animate={{
                y: phase === "idle" ? "101%" : phase === "cover" ? "0%" : "-101%",
            }}
            transition={{
                duration:
                    phase === "idle"
                        ? 0
                        : phase === "cover"
                          ? COVER_DURATION
                          : REVEAL_DURATION,
                ease: EASE,
            }}
            onAnimationComplete={handleComplete}
            className={`fixed inset-y-0 left-0 -right-6 z-[290] ${
                phase === "idle" ? "pointer-events-none" : "pointer-events-auto"
            }`}
        >
            <div
                className="absolute inset-0"
                style={{ backgroundImage: "linear-gradient(180deg, #101a0d 0%, #0c1508 100%)" }}
            />
            <span className="absolute inset-x-0 top-0 h-px bg-lime-400/70" />
            <span className="absolute inset-x-0 bottom-0 h-px bg-lime-400/70" />
        </motion.div>
    );
};

export default RouteTransition;