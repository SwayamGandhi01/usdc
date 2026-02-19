"use client";
import React from "react";
import {
    Mail,
    Twitter,
    Globe,
    Github,
    Disc,
} from "lucide-react";
import Image from "next/image";
import { FooterBackgroundGradient, TextHoverEffect } from "@/components/ui/hover-footer";

export function Footer() {
    const footerLinks = [
        {
            title: "Platform",
            links: [
                { label: "Technology", href: "#" },
                { label: "Security", href: "#" },
                { label: "Transparency", href: "#" },
                { label: "Compliance", href: "#" },
            ],
        },
        {
            title: "Resources",
            links: [
                { label: "Developers", href: "#" },
                { label: "Documentation", href: "#" },
                { label: "Governance", href: "#" },
                { label: "Blog", href: "#" },
            ],
        },
    ];

    const socialLinks = [
        { icon: <Twitter size={20} />, label: "Twitter", href: "#" },
        { icon: <Github size={20} />, label: "GitHub", href: "#" },
        { icon: <Disc size={20} />, label: "Discord", href: "#" },
        { icon: <Globe size={20} />, label: "Website", href: "#" },
    ];

    return (
        <footer className="relative h-fit overflow-hidden bg-black pb-10">
            <div className="max-w-7xl mx-auto px-6 py-20 z-40 relative">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand section */}
                    <div className="flex flex-col space-y-4">
                        <div className="relative w-32 h-10">
                            <Image
                                src="/logo.webp"
                                alt="USDC Logo"
                                fill
                                className="object-contain object-left"
                            />
                        </div>
                        <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
                            USDC is an energy infrastructure company focused on identifying and purchasing misused or under-utilized energy assets and converting them to Tier-3 HPC data centers
                        </p>
                    </div>

                    {/* Links */}
                    {footerLinks.map((section) => (
                        <div key={section.title}>
                            <h4 className="text-white text-base font-semibold mb-6">
                                {section.title}
                            </h4>
                            <ul className="space-y-3">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-text-secondary hover:text-primary transition-colors text-sm"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Newsletter / Contact */}
                    <div>
                        <h4 className="text-white text-base font-semibold mb-6">
                            Stay Updated
                        </h4>
                        <div className="flex items-center gap-2 mb-4">
                            <Mail className="text-primary w-5 h-5" />
                            <span className="text-text-secondary text-sm">contact@usdc.network</span>
                        </div>
                        <p className="text-xs text-text-tertiary">
                            Subscribe to our newsletter for the latest updates on protocol developments.
                        </p>
                    </div>
                </div>

                <hr className="border-t border-white/10 my-8" />

                <div className="flex flex-col md:flex-row justify-between items-center text-sm space-y-4 md:space-y-0">
                    <div className="flex space-x-6 text-text-secondary">
                        {socialLinks.map(({ icon, label, href }) => (
                            <a
                                key={label}
                                href={href}
                                aria-label={label}
                                className="hover:text-primary transition-colors"
                            >
                                {icon}
                            </a>
                        ))}
                    </div>
                    <p className="text-text-tertiary text-xs">
                        &copy; {new Date().getFullYear()} USDC Network. All rights reserved.
                    </p>
                </div>
            </div>

            {/* Large Text Hover Effect */}
            <div className="w-full flex items-center justify-center h-[20rem] md:h-[30rem] relative z-10 pointer-events-auto">
                <div className="w-full h-full max-w-7xl mx-auto">
                    <TextHoverEffect text="USDC" />
                </div>
            </div>

            <FooterBackgroundGradient />
        </footer>
    );
}
