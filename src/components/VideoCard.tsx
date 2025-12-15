"use client";

import { VideoResource } from "@/lib/types";
import { Play } from "lucide-react";
import { motion } from "framer-motion";

interface VideoCardProps {
    video: VideoResource;
    index: number;
}

export function VideoCard({ video, index }: VideoCardProps) {
    // Random slight rotation for organic feel
    const rotation = index % 2 === 0 ? 1 : -1;

    return (
        <motion.a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: rotation }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="group relative flex flex-col bg-white p-3 shadow-lg transition-all duration-300 hover:shadow-xl"
            style={{ borderRadius: "2px" }} // Sharp corners for photo paper feel
        >
            {/* Tape effect */}
            <div className="absolute -top-3 left-1/2 h-8 w-24 -translate-x-1/2 -rotate-2 bg-white/80 opacity-60 shadow-sm backdrop-blur-sm" />

            <div className="relative aspect-video w-full overflow-hidden bg-gray-100 grayscale transition-all duration-500 group-hover:grayscale-0">
                <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-primary shadow-lg">
                        <Play className="ml-1 h-5 w-5 fill-current" />
                    </div>
                </div>
            </div>

            <div className="mt-4 flex flex-col gap-1 px-1 pb-2">
                <h3 className="font-hand text-xl font-bold leading-tight text-primary">
                    {video.title}
                </h3>
                <p className="font-serif text-xs italic text-muted-foreground">
                    by {video.channelName} • {video.duration}
                </p>
            </div>
        </motion.a>
    );
}
