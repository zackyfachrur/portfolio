import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";

import { motion, useMotionValue, useReducedMotion, useTransform } from "../lib/motion";

const MIN_DURATION = 1600;
const MAX_DURATION = 2800;
const EXIT_HOLD = 180;
const START_HOLD = 200; // tahan di 000 sebelum mulai
const FONT_TIMEOUT = 800; // batas menunggu font
const MAX_FRAME_STEP = 32; // cegah lompatan saat frame tersendat

const EASE_CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];
const CURTAINS = [0, 1, 2];

// ease-in-out cubic: pelan di awal dan di akhir
const easeInOut = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const Preloader = () => {
    const reduceMotion = useReducedMotion();
    const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
    const [display, setDisplay] = useState(0);
    const loadedRef = useRef(false);
    const lenis = useLenis();

    const progress = useMotionValue(0);
    const barScale = useTransform(progress, [0, 100], [0, 1]);

    useEffect(() => {
        if (!lenis) return;

        if (!reduceMotion && phase === "loading") {
            lenis.stop();
            return () => lenis.start();
        }

        lenis.start();
    }, [lenis, phase, reduceMotion]);

    useEffect(() => {
        if (document.readyState === "complete") {
            loadedRef.current = true;
            return;
        }

        const handleLoad = () => {
            loadedRef.current = true;
        };

        window.addEventListener("load", handleLoad);
        return () => window.removeEventListener("load", handleLoad);
    }, []);

    // Driver progres.
    useEffect(() => {
        if (reduceMotion) return;

        let cancelled = false;
        let frame = 0;
        let fontTimeout = 0;
        let startTimeout = 0;
        let exitTimeout = 0;

        let startedAt = 0;
        let last = 0;
        let elapsed = 0;

        progress.set(0);

        const tick = (now: number) => {
            // Waktu maju sedikit demi sedikit, jadi lag tidak membuat angka melompat.
            elapsed += Math.min(Math.max(now - last, 0), MAX_FRAME_STEP);
            last = now;

            const ratio = Math.min(elapsed / MIN_DURATION, 1);
            const ceiling = loadedRef.current ? 1 : 0.9;

            const value = Math.min(easeInOut(ratio), ceiling) * 100;
            progress.set(value);
            // React melewati render kalau nilainya sama.
            setDisplay(Math.round(value));

            const timedOut = now - startedAt >= MAX_DURATION;

            if (timedOut || (ratio >= 1 && loadedRef.current)) {
                progress.set(100);
                setDisplay(100);
                exitTimeout = window.setTimeout(() => setPhase("exiting"), EXIT_HOLD);
                return;
            }

            frame = requestAnimationFrame(tick);
        };

        const fontReady = document.fonts
            .load("1em 'ClashDisplay-Semibold'")
            .catch(() => undefined);

        const fontFallback = new Promise<void>((resolve) => {
            fontTimeout = window.setTimeout(resolve, FONT_TIMEOUT);
        });

        Promise.race([fontReady, fontFallback]).then(() => {
            if (cancelled) return;

            startTimeout = window.setTimeout(() => {
                // Timer baru dihitung dari frame pertama.
                frame = requestAnimationFrame((now) => {
                    startedAt = now;
                    last = now;
                    tick(now);
                });
            }, START_HOLD);
        });

        return () => {
            cancelled = true;
            cancelAnimationFrame(frame);
            window.clearTimeout(fontTimeout);
            window.clearTimeout(startTimeout);
            window.clearTimeout(exitTimeout);
        };
    }, [progress, reduceMotion]);

    if (reduceMotion || phase === "done") {
        return null;
    }

    const isExiting = phase === "exiting";

    return (
        <motion.div
            role="status"
            aria-label="Loading portfolio"
            className="fixed inset-y-0 left-0 -right-6 z-300 select-none overscroll-none"
        >
            {/* Tirai: tiga kolom dengan gradient vertikal yang sama,
                jadi tidak ada garis sambung antar kolom. */}
            <div aria-hidden className="absolute inset-0 flex">
                {CURTAINS.map((index) => (
                    <motion.span
                        key={index}
                        initial={false}
                        animate={{ y: isExiting ? "100%" : "0%" }}
                        transition={{
                            duration: 0.78,
                            ease: EASE_CURTAIN,
                            delay: isExiting ? index * 0.06 : 0,
                        }}
                        onAnimationComplete={() => {
                            if (isExiting && index === CURTAINS.length - 1) {
                                setPhase("done");
                            }
                        }}
                        style={{
                            backgroundImage:
                                "linear-gradient(180deg, #0f190c 0%, #101a0d 55%, #0c1508 100%)",
                        }}
                        className="h-full flex-1"
                    />
                ))}
            </div>

            {/* Konten overlay */}
            <motion.div
                aria-hidden
                animate={{ opacity: isExiting ? 0 : 1, y: isExiting ? -12 : 0 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="absolute inset-0 flex flex-col justify-between px-6 py-6 sm:px-10 sm:py-8"
            >
                {/* Atas */}
                <div className="flex items-start justify-between gap-4">
                    <span
                        className="text-xl font-bold italic tracking-tight text-white sm:text-2xl"
                        style={{ fontFamily: "'ClashDisplay-Semibold'" }}
                    >
                        JakiDev<span className="not-italic text-lime-400">.</span>
                    </span>

                    <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/35 sm:text-[11px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
                        Portfolio — 2026
                    </span>
                </div>

                {/* Tengah */}
                <div className="flex flex-col items-center">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-lime-400/80">
                        Loading experience
                    </span>

                    <div className="mt-2 flex items-baseline gap-1">
                        <span
                            className="text-[22vw] font-semibold leading-none tabular-nums tracking-tight text-white sm:text-[16vw] lg:text-[11rem]"
                            style={{ fontFamily: "'ClashDisplay-Semibold'" }}
                        >
                            {String(display).padStart(3, "0")}
                        </span>
                        <span className="text-[4vw] font-medium text-white/25 sm:text-2xl lg:text-3xl">
                            %
                        </span>
                    </div>
                </div>

                {/* Bawah */}
                <div className="flex flex-col gap-4">
                    <div className="relative h-px w-full overflow-hidden bg-white/10">
                        <motion.span
                            style={{ scaleX: barScale }}
                            className="absolute inset-0 origin-left bg-lime-400/80"
                        />
                    </div>

                    <div className="flex items-center justify-between gap-4 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/30 sm:text-[10px]">
                        <span>React · TypeScript · Motion</span>
                        <span>Jakarta, ID</span>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Preloader;