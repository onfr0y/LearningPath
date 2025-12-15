"use client";

import { LearningPath, LearningStep } from "@/lib/types";
import { VideoCard } from "./VideoCard";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface PathVisualizerProps {
    path: LearningPath;
}

export function PathVisualizer({ path }: PathVisualizerProps) {
    return (
        <div className="mx-auto max-w-5xl px-4 py-16 paper-texture">
            <div className="mb-20 text-center">
                <h2 className="font-serif text-4xl italic text-foreground md:text-5xl">{path.topic}</h2>
                <div className="mx-auto mt-4 h-px w-24 bg-primary/40" />
                <p className="mt-6 font-hand text-2xl text-muted-foreground">{path.description}</p>
            </div>

            <div className="relative space-y-16 pl-8 md:pl-0">
                {/* Hand-drawn vertical line */}
                <div className="absolute left-8 top-4 bottom-4 w-px border-l border-dashed border-primary/30 md:left-1/2 md:-ml-px" />

                {path.steps.map((step, index) => (
                    <StepItem key={step.id} step={step} index={index} />
                ))}
            </div>
        </div>
    );
}

function StepItem({ step, index }: { step: LearningStep; index: number }) {
    const [isExpanded, setIsExpanded] = useState(index === 0);
    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className={cn(
                "relative flex flex-col gap-8 md:flex-row md:gap-16",
                isEven ? "md:flex-row-reverse" : ""
            )}
        >
            {/* Center Marker */}
            <div className="absolute left-0 -translate-x-[5px] md:left-1/2 md:-translate-x-[5px] top-0 z-10">
                <div className="h-3 w-3 rounded-full border border-primary bg-background ring-4 ring-background" />
            </div>

            {/* Date/Order Side */}
            <div className={cn("hidden md:flex flex-1 flex-col justify-start pt-1", isEven ? "items-start text-left" : "items-end text-right")}>
                <span className="font-hand text-2xl text-primary/60">Step 0{index + 1}</span>
                <span className="font-serif text-sm italic text-muted-foreground">{step.duration}</span>
            </div>

            {/* Content Side */}
            <div className="flex-1 pl-6 md:pl-0">
                <div
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="group cursor-pointer"
                >
                    <div className={cn("flex flex-col gap-2", !isEven && "md:items-end md:text-right")}>
                        <h3 className="font-serif text-3xl text-foreground decoration-primary/30 decoration-1 underline-offset-4 group-hover:underline transition-all">
                            {step.title}
                        </h3>
                        <p className="font-sans text-muted-foreground leading-relaxed max-w-md">
                            {step.description}
                        </p>
                        <div className="flex items-center gap-2 mt-2 text-primary/60 font-hand text-lg md:hidden">
                            <span>Step 0{index + 1}</span>
                            <span>•</span>
                            <span>{step.duration}</span>
                        </div>

                        <ChevronDown className={cn("mt-2 h-5 w-5 text-muted-foreground/50 transition-transform md:hidden", isExpanded && "rotate-180")} />
                    </div>

                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-visible"
                            >
                                <div className="pt-8">
                                    <div className={cn(
                                        "grid gap-6 sm:grid-cols-2",
                                        !isEven && "md:justify-items-end" // This doesn't strictly work for grid, but grid children are block. 
                                        // We might want to just align them or let them fill.
                                        // Let's simplify and just let them be cards.
                                    )}>
                                        {step.resources.map((resource, i) => (
                                            <div key={resource.id} className={cn(!isEven && "md:ml-auto")}>
                                                <VideoCard video={resource} index={i} />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
}
