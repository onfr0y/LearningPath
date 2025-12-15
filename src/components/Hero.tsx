"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroProps {
    onSearch: (topic: string) => void;
    isLoading: boolean;
}

export function Hero({ onSearch, isLoading }: HeroProps) {
    const [value, setValue] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (value.trim()) {
            onSearch(value.trim());
        }
    };

    return (
        <div className="relative flex min-h-[70vh] flex-col items-center justify-center px-4 text-center paper-texture">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 max-w-4xl"
            >
                <span className="mb-4 inline-block font-hand text-2xl text-primary -rotate-2">
                    Curated learning paths
                </span>

                <h1 className="mb-8 font-serif text-6xl font-medium tracking-tight text-foreground sm:text-8xl">
                    Master the <span className="italic text-primary">Art</span> of <br />
                    Learning
                </h1>

                <p className="mx-auto mb-12 max-w-2xl font-serif text-xl leading-relaxed text-muted-foreground italic">
                    "A journey of a thousand miles begins with a single step." <br />
                    <span className="not-italic text-sm mt-2 block font-sans uppercase tracking-widest opacity-60">
                        Describe your destination below
                    </span>
                </p>

                <form onSubmit={handleSubmit} className="relative mx-auto max-w-lg">
                    <div className="relative group">
                        <input
                            type="text"
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            placeholder="e.g. Photography, Gardening, React..."
                            className="w-full border-b-2 border-primary/20 bg-transparent py-4 text-center font-serif text-2xl text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors duration-300"
                            disabled={isLoading}
                        />

                        <button
                            type="submit"
                            disabled={isLoading || !value.trim()}
                            className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-primary opacity-50 hover:opacity-100 transition-opacity disabled:hidden"
                        >
                            <ArrowRight className="h-6 w-6" />
                        </button>
                    </div>

                    {/* Handwritten arrow pointing to input */}
                    <div className="absolute -left-24 top-1/2 hidden md:block opacity-60 rotate-12">
                        <span className="font-hand text-xl block mb-1">Start here</span>
                        <svg width="60" height="40" viewBox="0 0 60 40" fill="none" stroke="currentColor" className="text-primary">
                            <path d="M5 5 C 20 20, 40 0, 50 30" strokeWidth="1.5" strokeLinecap="round" />
                            <path d="M45 25 L 50 30 L 55 22" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}
