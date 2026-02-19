"use client";

import { useEffect, useRef, useCallback, useState } from "react";

interface ScrollSequenceOptions {
    frameCount: number;
    framePath: (index: number) => string;
}

export function useScrollSequence({
    frameCount,
    framePath,
}: ScrollSequenceOptions) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sectionRef = useRef<HTMLDivElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const currentFrameRef = useRef(0);
    const targetFrameRef = useRef(0);
    const rafIdRef = useRef<number | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [progress, setProgress] = useState(0);

    // Stable framePath ref
    const framePathRef = useRef(framePath);
    framePathRef.current = framePath;

    // Preload all images into memory
    useEffect(() => {
        let loadedCount = 0;
        const imgs: HTMLImageElement[] = new Array(frameCount);

        for (let i = 0; i < frameCount; i++) {
            const img = new Image();
            img.src = framePathRef.current(i + 1); // 1-indexed filenames
            img.onload = img.onerror = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    imagesRef.current = imgs;
                    setIsLoaded(true);
                }
            };
            imgs[i] = img;
        }
    }, [frameCount]);

    // Canvas drawing — "cover" fit, DPR-aware
    const drawFrame = useCallback((index: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const img = imagesRef.current[index];
        if (!ctx || !img || !img.naturalWidth) return;

        const dpr = window.devicePixelRatio || 1;
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;

        // Only resize buffer when CSS size changes
        if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
            canvas.width = w * dpr;
            canvas.height = h * dpr;
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Cover-fit
        const canvasAspect = w / h;
        const imgAspect = img.naturalWidth / img.naturalHeight;
        let dw: number, dh: number, dx: number, dy: number;

        if (canvasAspect > imgAspect) {
            dw = w;
            dh = w / imgAspect;
            dx = 0;
            dy = (h - dh) / 2;
        } else {
            dh = h;
            dw = h * imgAspect;
            dy = 0;
            dx = (w - dw) / 2;
        }

        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, dx, dy, dw, dh);
    }, []);

    // Smooth interpolation render loop (lerp between current and target frame)
    useEffect(() => {
        if (!isLoaded) return;

        // Draw frame 0 immediately
        drawFrame(0);

        const tick = () => {
            const current = currentFrameRef.current;
            const target = targetFrameRef.current;

            // Lerp for ultra-smooth interpolation
            const next = current + (target - current) * 0.15;
            const rounded = Math.round(next);

            if (rounded !== Math.round(current)) {
                drawFrame(rounded);
            }

            currentFrameRef.current = next;
            rafIdRef.current = requestAnimationFrame(tick);
        };

        rafIdRef.current = requestAnimationFrame(tick);
        return () => {
            if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
        };
    }, [isLoaded, drawFrame]);

    // Native scroll event → target frame mapping
    // Works regardless of Lenis — Lenis still smooths the scroll, but we read window.scrollY
    useEffect(() => {
        if (!isLoaded) return;

        const onScroll = () => {
            const section = sectionRef.current;
            if (!section) return;

            const scrollY = window.scrollY;

            // Section's position relative to document top
            const sectionTop = section.offsetTop;
            // Total scrubbing distance = section height minus one viewport
            const scrubDistance = section.offsetHeight - window.innerHeight;

            if (scrubDistance <= 0) return;

            // How far we've scrolled into the section
            const scrolledIntoSection = scrollY - sectionTop;
            const raw = scrolledIntoSection / scrubDistance;
            const clamped = Math.min(Math.max(raw, 0), 1);

            setProgress(clamped);

            // Map progress → frame index
            const frame = Math.min(
                frameCount - 1,
                Math.max(0, Math.floor(clamped * (frameCount - 1)))
            );
            targetFrameRef.current = frame;
        };

        // Initial calculation
        onScroll();

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [isLoaded, frameCount]);

    // Handle window resize — redraw current frame
    useEffect(() => {
        const onResize = () => {
            if (isLoaded) {
                drawFrame(Math.round(currentFrameRef.current));
            }
        };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, [isLoaded, drawFrame]);

    return { canvasRef, sectionRef, progress, isLoaded };
}
