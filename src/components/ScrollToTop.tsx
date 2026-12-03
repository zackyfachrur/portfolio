import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";

const OFFSET = -80;

const ScrollToTop = () => {
    const { pathname, hash, key } = useLocation();
    const lenis = useLenis();
    const previousPath = useRef(pathname);

    useEffect(() => {
        lenis?.start();

        const pageChanged = previousPath.current !== pathname;
        previousPath.current = pathname;

        if (hash) {
            const target = document.querySelector(hash);

            if (!lenis) {
                target?.scrollIntoView({ behavior: "smooth", block: "start" });
                return;
            }

            // Saat pindah halaman, tinggi dokumen berubah drastis.
            // Reset dulu supaya posisi internal Lenis tidak basi.
            if (pageChanged) {
                lenis.scrollTo(0, { immediate: true, force: true });
            }

            const frame = window.requestAnimationFrame(() => {
                lenis.resize();
                lenis.scrollTo(target as HTMLElement, {
                    offset: OFFSET,
                    duration: 1.2,
                    force: true,
                });
            });

            return () => window.cancelAnimationFrame(frame);
        }

        if (lenis) {
            lenis.scrollTo(0, { immediate: true, force: true });
        } else {
            window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        }
    }, [pathname, hash, key, lenis]);

    return null;
};

export default ScrollToTop;