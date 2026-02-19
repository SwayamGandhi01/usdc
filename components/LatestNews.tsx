"use client";
import React from "react";
import { ArticleCard } from "@/components/ui/article-cards";

const articles = [
    {
        category: 'INFRASTRUCTURE',
        title: 'Expanding Our Grid: 200MW in Texas',
        price: 0.00,
        // Unsplash: Data center / Server room
        imageUrl: 'https://images.unsplash.com/photo-1558494949-ef526b0042a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        gradient: 'from-cyan-500/80 to-blue-600/80',
    },
    {
        category: 'TECHNOLOGY',
        title: 'The Future of Sustainable Compute',
        price: 0.00,
        // Unsplash: Abstract tech / circuit
        imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        gradient: 'from-violet-500/80 to-purple-600/80',
    },
    {
        category: 'ENERGY',
        title: 'Repurposing Stranded Assets',
        price: 0.00,
        // Unsplash: Renewable energy / Solar
        imageUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        gradient: 'from-emerald-500/80 to-teal-600/80',
    },
    {
        category: 'COMMUNITY',
        title: 'Governance Proposal #42 Passed',
        price: 0.00,
        // Unsplash: People / Meeting
        imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        gradient: 'from-orange-400/80 to-red-500/80',
    },
    {
        category: 'PARTNERSHIPS',
        title: 'Strategic Alliance with EnerTech',
        price: 0.00,
        // Unsplash: Handshake / Business
        imageUrl: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        gradient: 'from-blue-400/80 to-indigo-600/80',
    },
    {
        category: 'INSIGHTS',
        title: 'HPC Demand in the AI Era',
        price: 0.00,
        // Unsplash: Code / Screen
        imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        gradient: 'from-pink-500/80 to-rose-600/80',
    },
];

export function LatestNews() {
    return (
        <section className="py-24 px-4 bg-black relative">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Latest News.</h2>
                    <p className="text-text-secondary text-lg max-w-2xl">
                        Stay updated with the latest developments in energy infrastructure, technology, and governance at USDC.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                    {articles.map((article, index) => (
                        <ArticleCard
                            key={index}
                            category={article.category}
                            title={article.title}
                            price={article.price}
                            imageUrl={article.imageUrl}
                            gradient={article.gradient}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
