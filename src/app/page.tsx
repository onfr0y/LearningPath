"use client";

import { useState } from "react";
import { Hero } from "@/components/Hero";
import { PathVisualizer } from "@/components/PathVisualizer";
import { getLearningPathAction } from "./actions";
import { LearningPath } from "@/lib/types";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [path, setPath] = useState<LearningPath | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (topic: string) => {
    setIsLoading(true);
    setPath(null); // Reset previous path
    try {
      // Call the server action
      const result = await getLearningPathAction(topic);
      if (result) {
        setPath(result);
      } else {
        // Fallback to mock if API fails or key is missing (for demo robustness)
        // Or show an error. For now let's just log it.
        console.error("Failed to fetch from Gemini (check API key)");
      }
    } catch (error) {
      console.error("Failed to generate path:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <AnimatePresence mode="wait">
        {!path ? (
          <motion.div
            key="hero"
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-1 flex-col justify-center"
          >
            <Hero onSearch={handleSearch} isLoading={isLoading} />
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container mx-auto py-8">
              <button
                onClick={() => setPath(null)}
                className="mb-8 ml-4 text-sm text-muted-foreground hover:text-white transition-colors"
              >
                ← Back to Search
              </button>
              <PathVisualizer path={path} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
