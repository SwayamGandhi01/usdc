"use client";

import Link from "next/link";
import Image from "next/image";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

// Register GSAP Plugins safely
if (typeof window !== "undefined") {
    gsap.registerPlugin(CustomEase);
}

export function SterlingGateKineticNavigation() {
    // We need a ref for the parent container to scope GSAP
    const containerRef = useRef<HTMLDivElement>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Initial Setup & Hover Effects
    useEffect(() => {
        if (!containerRef.current) return;

        // Create custom easing
        try {
            if (!gsap.parseEase("main")) {
                CustomEase.create("main", "0.65, 0.01, 0.05, 0.99");
                gsap.defaults({ ease: "main", duration: 0.7 });
            }
        } catch (e) {
            console.warn("CustomEase failed to load, falling back to default.", e);
            gsap.defaults({ ease: "power2.out", duration: 0.7 });
        }

        const ctx = gsap.context(() => {
            // 1. Arrow Animation (Removed from indicator, but keeping logic if arrow existed/restored elsewhere)
            // Since arrow is removed from JSX, this selector won't find anything, which is fine (safe check).
            const arrowLine = document.querySelector(".arrow-line");
            if (arrowLine) {
                const pathLength = (arrowLine as SVGPathElement).getTotalLength();
                gsap.set(arrowLine, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
                const arrowTl = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });
                arrowTl
                    .to(arrowLine, { strokeDashoffset: 0, duration: 1, ease: "power2.out" })
                    .to({}, { duration: 1.2 })
                    .to(arrowLine, { strokeDashoffset: -pathLength, duration: 0.6, ease: "power2.in" })
                    .set(arrowLine, { strokeDashoffset: pathLength });
            }

            // 2. Shape Hover
            // Updated Selectors: .menu-list-item -> .menu-list-item, .abstract-shapes -> .ambient-background-shapes
            const menuItems = containerRef.current!.querySelectorAll(".menu-list-item[data-shape]");
            const shapesContainer = containerRef.current!.querySelector(".ambient-background-shapes");

            menuItems.forEach((item) => {
                const shapeIndex = item.getAttribute("data-shape");
                // Updated Selector: .shape -> .bg-shape
                const shape = shapesContainer ? shapesContainer.querySelector(`.bg-shape-${shapeIndex}`) : null;

                if (!shape) return;

                // Updated Selector: .shape-el -> .shape-element
                const shapeEls = shape.querySelectorAll(".shape-element");

                const onEnter = () => {
                    if (shapesContainer) {
                        // Updated Selector: .shape -> .bg-shape
                        shapesContainer.querySelectorAll(".bg-shape").forEach((s) => s.classList.remove("active"));
                    }
                    shape.classList.add("active");

                    gsap.fromTo(shapeEls,
                        { scale: 0.5, opacity: 0, rotation: -10 },
                        { scale: 1, opacity: 1, rotation: 0, duration: 0.6, stagger: 0.08, ease: "back.out(1.7)", overwrite: "auto" }
                    );
                };

                const onLeave = () => {
                    gsap.to(shapeEls, {
                        scale: 0.8, opacity: 0, duration: 0.3, ease: "power2.in",
                        onComplete: () => shape.classList.remove("active"),
                        overwrite: "auto"
                    });
                };

                item.addEventListener("mouseenter", onEnter);
                item.addEventListener("mouseleave", onLeave);

                (item as any)._cleanup = () => {
                    item.removeEventListener("mouseenter", onEnter);
                    item.removeEventListener("mouseleave", onLeave);
                };
            });

        }, containerRef);

        return () => {
            ctx.revert();
            if (containerRef.current) {
                const items = containerRef.current.querySelectorAll(".menu-list-item[data-shape]");
                items.forEach((item: any) => item._cleanup && item._cleanup());
            }
        };
    }, []);

    // Menu Open/Close Animation Effect
    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // Updated Selectors: .nav -> .nav-overlay-wrapper, .menu -> .menu-content
            const navWrap = containerRef.current!.querySelector(".nav-overlay-wrapper");
            const menu = containerRef.current!.querySelector(".menu-content");
            const overlay = containerRef.current!.querySelector(".overlay");
            // Updated Selector: .bg-panel -> .backdrop-layer
            const bgPanels = containerRef.current!.querySelectorAll(".backdrop-layer");
            // Updated Selector: .menu-link -> .nav-link
            const menuLinks = containerRef.current!.querySelectorAll(".nav-link");
            const fadeTargets = containerRef.current!.querySelectorAll("[data-menu-fade]");

            // Updated Selector: .menu-button -> .nav-close-btn
            const menuButton = containerRef.current!.querySelector(".nav-close-btn");
            const menuButtonTexts = menuButton?.querySelectorAll("p");
            // Updated Selector: .menu-button-icon -> .menu-button-icon (unchanged in CSS/JSX?) No, wait, CSS had .menu-button-icon
            const menuButtonIcon = menuButton?.querySelector(".menu-button-icon");

            const tl = gsap.timeline();

            if (isMenuOpen) {
                // OPEN
                if (navWrap) navWrap.setAttribute("data-nav", "open");

                tl.set(navWrap, { display: "block" })
                    .set(menu, { xPercent: 0 }, "<");

                // Animate Button Text Swapping if it exists
                if (menuButtonTexts) {
                    tl.fromTo(menuButtonTexts, { yPercent: 0 }, { yPercent: -100, stagger: 0.2 }, "<");
                }

                if (menuButtonIcon) {
                    tl.fromTo(menuButtonIcon, { rotate: 0 }, { rotate: 315 }, "<");
                }

                if (overlay) {
                    tl.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1 }, "<");
                }

                tl.fromTo(bgPanels, { xPercent: 101 }, { xPercent: 0, stagger: 0.12, duration: 0.575 }, "<")
                    .fromTo(menuLinks, { yPercent: 140, rotate: 10 }, { yPercent: 0, rotate: 0, stagger: 0.05 }, "<+=0.35");

                if (fadeTargets.length) {
                    // Keep clearProps: "all" for blog entry fix
                    tl.fromTo(fadeTargets, { autoAlpha: 0, yPercent: 50 }, { autoAlpha: 1, yPercent: 0, stagger: 0.04, clearProps: "all" }, "<+=0.2");
                }

            } else {
                // CLOSE
                if (navWrap) navWrap.setAttribute("data-nav", "closed");

                if (overlay) {
                    tl.to(overlay, { autoAlpha: 0 });
                }

                tl.to(menu, { xPercent: 120 }, "<");

                // Animate Button Text and Icon Back
                if (menuButtonTexts) {
                    tl.to(menuButtonTexts, { yPercent: 0 }, "<");
                }

                if (menuButtonIcon) {
                    tl.to(menuButtonIcon, { rotate: 0 }, "<");
                }

                tl.set(navWrap, { display: "none" });
            }

        }, containerRef);

        return () => ctx.revert();
    }, [isMenuOpen]);

    // keydown Escape handling
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape" && isMenuOpen) {
                setIsMenuOpen(false);
            }
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [isMenuOpen]);

    const toggleMenu = () => setIsMenuOpen(prev => !prev);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <div ref={containerRef}>
            <div className="site-header-wrapper fixed top-0 left-0 w-full z-50 mix-blend-difference text-white">
                <header className="header py-6 px-8">
                    <div className="container is--full max-w-7xl mx-auto flex justify-between items-center">
                        <nav className="nav-row w-full flex justify-between items-center">
                            <Link href="/" aria-label="home" className="nav-logo-row w-inline-block">
                                <Image
                                    src="/logo.webp"
                                    alt="USDC Logo"
                                    width={100}
                                    height={32}
                                    className="h-8 w-auto object-contain"
                                />
                            </Link>
                            <div className="nav-row__right flex items-center gap-6">
                                {/* Clean Menu Indicator (Arrow Removed) */}
                                <div className="nav-toggle-label hidden md:flex items-center gap-2 cursor-pointer group" onClick={toggleMenu}>
                                    <span className="toggle-text text-sm font-medium uppercase tracking-wider group-hover:text-primary transition-colors">Menu</span>
                                </div>

                                {/* Restored Menu Button */}
                                <button role="button" className="nav-close-btn relative w-10 h-10 flex items-center justify-center rounded-full border border-white/20 hover:border-white/50 transition-colors overflow-hidden" onClick={toggleMenu}>
                                    <div className="menu-button-text absolute w-full h-full flex flex-col items-center justify-center transition-transform duration-500">
                                        {/* <p className="p-large text-[10px] uppercase font-bold">Menu</p>
                      <p className="p-large text-[10px] uppercase font-bold">Close</p> */}
                                        {/* Removed text inside button to match minimal look, kept icon */}
                                    </div>
                                    <div className="icon-wrap w-4 h-4 relative z-10">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="100%"
                                            viewBox="0 0 16 16"
                                            fill="none"
                                            className="menu-button-icon w-full h-full"
                                        >
                                            <path
                                                d="M7.33333 16L7.33333 -3.2055e-07L8.66667 -3.78832e-07L8.66667 16L7.33333 16Z"
                                                fill="currentColor"
                                            ></path>
                                            <path
                                                d="M16 8.66667L-2.62269e-07 8.66667L-3.78832e-07 7.33333L16 7.33333L16 8.66667Z"
                                                fill="currentColor"
                                            ></path>
                                        </svg>
                                    </div>
                                </button>
                            </div>
                        </nav>
                    </div>
                </header>
            </div>

            <section className="fullscreen-menu-container fixed inset-0 z-40 pointer-events-none">
                <div data-nav="closed" className="nav-overlay-wrapper hidden w-full h-full pointer-events-auto">
                    {/* Overlay must stay above or below depending on desired clickability. 
              The original has it cover content. */}
                    <div className="overlay absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0" onClick={closeMenu}></div>
                    <nav className="menu-content absolute right-0 top-0 w-full md:w-[600px] h-full bg-bg border-l border-white/10 translate-x-[120%]">
                        <div className="menu-bg absolute inset-0 overflow-hidden pointer-events-none">
                            <div className="backdrop-layer first absolute inset-0 bg-surface translate-x-full"></div>
                            <div className="backdrop-layer second absolute inset-0 bg-surface-hover translate-x-full"></div>
                            <div className="backdrop-layer absolute inset-0 bg-bg translate-x-full"></div>

                            {/* Abstract shapes container */}
                            <div className="ambient-background-shapes absolute inset-0 opacity-50">
                                {/* Shape 1: Floating circles */}
                                <svg className="bg-shape bg-shape-1 absolute inset-0 w-full h-full opacity-0 scale-50" viewBox="0 0 400 400" fill="none">
                                    <circle className="shape-element" cx="80" cy="120" r="40" fill="var(--color-primary)" opacity="0.15" />
                                    <circle className="shape-element" cx="300" cy="80" r="60" fill="var(--color-accent)" opacity="0.12" />
                                    <circle className="shape-element" cx="200" cy="300" r="80" fill="var(--color-primary-light)" opacity="0.1" />
                                    <circle className="shape-element" cx="350" cy="280" r="30" fill="var(--color-primary)" opacity="0.15" />
                                </svg>

                                {/* Shape 2: Wave pattern */}
                                <svg className="bg-shape bg-shape-2 absolute inset-0 w-full h-full opacity-0 scale-50" viewBox="0 0 400 400" fill="none">
                                    <path
                                        className="shape-element"
                                        d="M0 200 Q100 100, 200 200 T 400 200"
                                        stroke="var(--color-primary)"
                                        strokeWidth="2"
                                        fill="none"
                                        opacity="0.2"
                                    />
                                    <path
                                        className="shape-element"
                                        d="M0 280 Q100 180, 200 280 T 400 280"
                                        stroke="var(--color-accent)"
                                        strokeWidth="1"
                                        fill="none"
                                        opacity="0.15"
                                    />
                                </svg>

                                {/* Shape 3: Grid dots */}
                                <svg className="bg-shape bg-shape-3 absolute inset-0 w-full h-full opacity-0 scale-50" viewBox="0 0 400 400" fill="none">
                                    <circle className="shape-element" cx="50" cy="50" r="2" fill="var(--color-primary)" opacity="0.3" />
                                    <circle className="shape-element" cx="150" cy="50" r="2" fill="var(--color-accent)" opacity="0.3" />
                                    <circle className="shape-element" cx="250" cy="50" r="2" fill="var(--color-primary-light)" opacity="0.3" />
                                    <circle className="shape-element" cx="350" cy="50" r="2" fill="var(--color-primary)" opacity="0.3" />
                                </svg>

                                {/* Shape 4: Organic blobs */}
                                <svg className="bg-shape bg-shape-4 absolute inset-0 w-full h-full opacity-0 scale-50" viewBox="0 0 400 400" fill="none">
                                    <path
                                        className="shape-element"
                                        d="M100 100 Q150 50, 200 100 Q250 150, 200 200 Q150 250, 100 200 Q50 150, 100 100"
                                        fill="var(--color-primary)"
                                        opacity="0.12"
                                    />
                                    <path
                                        className="shape-element"
                                        d="M250 200 Q300 150, 350 200 Q400 250, 350 300 Q400 250, 350 300 Q400 250, 350 300 Q300 350, 250 300 Q200 250, 250 200"
                                        fill="var(--color-accent)"
                                        opacity="0.1"
                                    />
                                </svg>

                                {/* Shape 5: Diagonal lines */}
                                <svg className="bg-shape bg-shape-5 absolute inset-0 w-full h-full opacity-0 scale-50" viewBox="0 0 400 400" fill="none">
                                    <line className="shape-element" x1="0" y1="100" x2="300" y2="400" stroke="var(--color-primary)" strokeWidth="1" opacity="0.15" />
                                    <line className="shape-element" x1="100" y1="0" x2="400" y2="300" stroke="var(--color-accent)" strokeWidth="1" opacity="0.12" />
                                    <line className="shape-element" x1="200" y1="0" x2="400" y2="200" stroke="var(--color-primary-light)" strokeWidth="1" opacity="0.1" />
                                </svg>
                            </div>
                        </div>

                        <div className="menu-content-wrapper relative z-10 w-full h-full flex flex-col justify-center px-16">
                            <ul className="menu-list flex flex-col gap-4">
                                <li className="menu-list-item transform translate-y-[140%] rotate-[10deg]" data-shape="1">
                                    <a href="#" className="nav-link w-inline-block group">
                                        <p className="nav-link-text text-5xl md:text-6xl font-bold tracking-tight text-white group-hover:text-primary transition-colors">Products</p>
                                    </a>
                                </li>
                                <li className="menu-list-item transform translate-y-[140%] rotate-[10deg]" data-shape="2">
                                    <a href="#" className="nav-link w-inline-block group">
                                        <p className="nav-link-text text-5xl md:text-6xl font-bold tracking-tight text-white group-hover:text-accent transition-colors">Solutions</p>
                                    </a>
                                </li>
                                <li className="menu-list-item transform translate-y-[140%] rotate-[10deg]" data-shape="3">
                                    <a href="#" className="nav-link w-inline-block group">
                                        <p className="nav-link-text text-5xl md:text-6xl font-bold tracking-tight text-white group-hover:text-primary-light transition-colors">Developers</p>
                                    </a>
                                </li>
                                <li className="menu-list-item transform translate-y-[140%] rotate-[10deg]" data-shape="4">
                                    <a href="#" className="nav-link w-inline-block group">
                                        <p className="nav-link-text text-5xl md:text-6xl font-bold tracking-tight text-white group-hover:text-info transition-colors" data-menu-fade>Blog</p>
                                    </a>
                                </li>
                                <li className="menu-list-item transform translate-y-[140%] rotate-[10deg]" data-shape="5">
                                    <a href="#" className="nav-link w-inline-block group">
                                        <p className="nav-link-text text-5xl md:text-6xl font-bold tracking-tight text-white group-hover:text-success transition-colors">Contact</p>
                                    </a>
                                </li>
                            </ul>

                            <div className="mt-12 pt-12 border-t border-white/10 flex gap-8">
                                <a href="#" className="text-sm text-text-secondary hover:text-white transition-colors">Twitter</a>
                                <a href="#" className="text-sm text-text-secondary hover:text-white transition-colors">LinkedIn</a>
                                <a href="#" className="text-sm text-text-secondary hover:text-white transition-colors">Discord</a>
                            </div>
                        </div>
                    </nav>
                </div>
            </section>
        </div>
    );
}
