"use client";

import React from "react";
import { useScrollSequence } from "@/hooks/useScrollSequence";

const FRAME_COUNT = 192;

export function HeroScrollSequence() {
    const { canvasRef, sectionRef, progress, isLoaded } = useScrollSequence({
        frameCount: FRAME_COUNT,
        framePath: (index) =>
            `/hero-section/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`,
    });

    // Text segment visibility based on scroll progress
    const headlineOpacity = Math.max(0, 1 - progress * 3);
    const headlineY = progress * -60;
    const subtitleOpacity = Math.max(0, Math.min(1, 1 - (progress - 0.05) * 3));
    const subtitleY = progress * -40;
    const ctaOpacity = Math.max(0, Math.min(1, 1 - (progress - 0.1) * 4));

    return (
        <section ref={sectionRef} className="relative h-[400vh]">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
                {/* Loading State */}
                {!isLoaded && (
                    <div className="absolute inset-0 z-30 flex items-center justify-center bg-black">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-12 h-12 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                            <p className="text-sm text-white/50 font-mono tracking-wider uppercase">
                                Loading Experience
                            </p>
                        </div>
                    </div>
                )}

                {/* Canvas — full-bleed scroll-driven frame sequence */}
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full"
                    style={{ display: "block" }}
                />

                {/* Dark gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none" />

                {/* Text Content Layer */}
                <div className="relative z-20 h-full max-w-7xl mx-auto px-8 flex items-center">
                    <div className="max-w-2xl">
                        <h1
                            className="text-hero text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-[1.1] tracking-tight text-white"
                            style={{
                                opacity: headlineOpacity,
                                transform: `translateY(${headlineY}px)`,
                                willChange: "transform, opacity",
                            }}
                        >
                            Powering the Future of Data: <span className="gradient-text">Expert Data Center Development</span> for the Digital Age
                        </h1>

                        <p
                            className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl leading-relaxed"
                            style={{
                                opacity: subtitleOpacity,
                                transform: `translateY(${subtitleY}px)`,
                                willChange: "transform, opacity",
                            }}
                        >
                            We specialize in building and managing state-of-the-art data centers, providing infrastructure solutions tailored for the evolving needs of the digital economy.
                        </p>

                        <div
                            className="flex gap-4"
                            style={{
                                opacity: ctaOpacity,
                                willChange: "opacity",
                            }}
                        >
                            <button className="px-8 py-4 bg-primary text-black font-semibold rounded-full hover:bg-primary-light transition-colors">
                                Start Now
                            </button>
                            <button className="px-8 py-4 border border-white/20 hover:bg-white/10 rounded-full transition-colors backdrop-blur-sm text-white">
                                Learn More
                            </button>
                        </div>
                    </div>
                </div>

                {/* Scroll hint at bottom */}
                <div
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 transition-opacity duration-500"
                    style={{ opacity: Math.max(0, 1 - progress * 5) }}
                >
                    <span className="text-xs text-white/40 uppercase tracking-[0.2em] font-mono">
                        Scroll to explore
                    </span>
                    <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
                        <div className="w-1 h-2 rounded-full bg-white/50 animate-bounce" />
                    </div>
                </div>
            </div>
        </section>
    );
}
