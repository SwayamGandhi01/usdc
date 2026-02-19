import React from 'react'
import { SterlingGateKineticNavigation } from "@/components/ui/navigation";
import { HeroScrollSequence } from "@/components/HeroScrollSequence";
import { RoadmapTimeline } from "@/components/RoadmapTimeline";
import { LatestNews } from "@/components/LatestNews";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="w-full min-h-screen">
      <SterlingGateKineticNavigation />

      {/* Scroll-Driven Hero Sequence */}
      <HeroScrollSequence />

      {/* Shapes Section for Scroll Testing */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-section-title text-4xl md:text-5xl mb-8">Seamless Integration</h2>
            <p className="text-body text-lg text-text-secondary mb-6">
              Connect your business to the world with our advanced API infrastructure. Built for developers, designed for scale.
            </p>
            <ul className="space-y-4">
              {[1, 2, 3].map((i) => (
                <li key={i} className="flex items-center gap-4 text-text-secondary">
                  <div className="w-2 h-2 rounded-full bg-accent"></div>
                  <span>Enterprise-grade security</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="aspect-square rounded-3xl bg-surface border border-white/5 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5 opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary blur-[100px] rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Roadmap Timeline */}
      <RoadmapTimeline />

      {/* Metrics Section */}
      <section className="py-32 bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {[
            { label: "Total Volume", value: "$1.2T+" },
            { label: "Transactions", value: "500M+" },
            { label: "Countries", value: "190+" },
          ].map((item, i) => (
            <div key={i}>
              <p className="text-metric text-5xl md:text-6xl text-white mb-2">{item.value}</p>
              <p className="text-label text-text-secondary uppercase tracking-wider">{item.label}</p>
            </div>
          ))}
        </div>
      </section>
      <LatestNews />
      <Footer />
    </div>
  )
}
