"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ARCHITECTURES } from "@/data/architectures";
import ArchitectureVisualizer from "./ArchitectureVisualizer";
import { ChevronRight, ChevronLeft } from "lucide-react";

export default function GlobalArchitectureSection() {
    const projectNames = Object.keys(ARCHITECTURES);
    const [currentIndex, setCurrentIndex] = useState(0);
    const activeProject = projectNames[currentIndex];
    const activeData = ARCHITECTURES[activeProject];

    const next = () => setCurrentIndex((prev) => (prev + 1) % projectNames.length);
    const prev = () => setCurrentIndex((prev) => (prev - 1 + projectNames.length) % projectNames.length);

    return (
        <section id="systems" className="py-24 bg-zinc-950/50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-outfit">
                        System Architectures
                    </h2>
                    <p className="text-zinc-500 max-w-2xl mx-auto">
                        Explore the underlying engineering and data flow of my flagship projects.
                    </p>
                </div>

                <div className="relative group">
                    {/* Controls */}
                    <div className="absolute top-1/2 -translate-y-1/2 left-4 z-20 flex flex-col gap-4">
                        <button
                            onClick={prev}
                            className="p-3 bg-zinc-900/80 border border-zinc-800 rounded-full hover:bg-zinc-800 transition-all text-white"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                    </div>
                    <div className="absolute top-1/2 -translate-y-1/2 right-4 z-20 flex flex-col gap-4">
                        <button
                            onClick={next}
                            className="p-3 bg-zinc-900/80 border border-zinc-800 rounded-full hover:bg-zinc-800 transition-all text-white"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Label */}
                    <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20">
                        <motion.div
                            key={activeProject}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="px-6 py-2 glass border border-blue-500/30 rounded-full text-blue-400 font-bold font-mono text-sm tracking-widest uppercase"
                        >
                            Project: {activeProject}
                        </motion.div>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeProject}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.5 }}
                        >
                            <ArchitectureVisualizer
                                nodes={activeData.nodes}
                                edges={activeData.edges}
                                height="600px"
                            />
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Project Selector Dots */}
                <div className="flex justify-center gap-2 mt-8">
                    {projectNames.map((name, idx) => (
                        <button
                            key={name}
                            onClick={() => setCurrentIndex(idx)}
                            className={`w-2 h-2 rounded-full transition-all ${currentIndex === idx ? "w-8 bg-blue-500" : "bg-zinc-800 hover:bg-zinc-700"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
