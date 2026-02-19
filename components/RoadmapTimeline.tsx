"use client";
import React from "react";
import { Timeline } from "@/components/ui/timeline";
import { CheckCircle2, Factory, Zap, Building2 } from "lucide-react";

export function RoadmapTimeline() {
    const data = [
        {
            title: "2024",
            content: (
                <div>
                    <p className="text-text-secondary text-xs md:text-sm font-normal mb-8">
                        Laying the groundwork for a decentralized future.
                    </p>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="p-6 rounded-2xl bg-surface border border-white/5 hover:border-primary/20 transition-colors">
                            <div className="flex items-center gap-3 mb-3">
                                <CheckCircle2 className="text-primary w-6 h-6" />
                                <h4 className="text-white text-lg font-medium">Feasibility & Funding</h4>
                            </div>
                            <p className="text-text-tertiary text-sm">
                                Comprehensive feasibility studies and securing initial funding rounds to kickstart the project.
                            </p>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: "2025",
            content: (
                <div>
                    <p className="text-text-secondary text-xs md:text-sm font-normal mb-8">
                        Commencing the construction of our core infrastructure.
                    </p>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="p-6 rounded-2xl bg-surface border border-white/5 hover:border-primary/20 transition-colors">
                            <div className="flex items-center gap-3 mb-3">
                                <Factory className="text-white w-6 h-6" />
                                <h4 className="text-white text-lg font-medium">Build Phase-1</h4>
                            </div>
                            <p className="text-text-tertiary text-sm">
                                Initial construction of the data center facilities and installation of primary networking equipment.
                            </p>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: "2026",
            content: (
                <div>
                    <p className="text-text-secondary text-xs md:text-sm font-normal mb-8">
                        Launching the pilot program to validate operational capability.
                    </p>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="p-6 rounded-2xl bg-surface border border-white/5 hover:border-primary/20 transition-colors">
                            <div className="flex items-center gap-3 mb-3">
                                <Zap className="text-accent w-6 h-6" />
                                <h4 className="text-white text-lg font-medium">20 MW Pilot Complete</h4>
                            </div>
                            <p className="text-text-tertiary text-sm">
                                Successful deployment and testing of a 20MW capacity pilot to ensure stability and efficiency.
                            </p>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            title: "2026-27",
            content: (
                <div>
                    <p className="text-text-secondary text-xs md:text-sm font-normal mb-4">
                        Scaling up to meet global demand with hyperscale infrastructure.
                    </p>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="p-6 rounded-2xl bg-surface border border-white/5 hover:border-primary/20 transition-colors">
                            <div className="flex items-center gap-3 mb-3">
                                <Building2 className="text-primary w-6 h-6" />
                                <h4 className="text-white text-lg font-medium">200 MW Hyperscale Builds</h4>
                            </div>
                            <p className="text-text-tertiary text-sm">
                                Expansion to 200MW capacity, establishing a truly hyperscale environment for global digital assets.
                            </p>
                        </div>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <div className="w-full">
            <Timeline data={data} />
        </div>
    );
}
