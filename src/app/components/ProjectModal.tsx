"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github, Layers } from "lucide-react";
import ArchitectureVisualizer from "./ArchitectureVisualizer";
import { ARCHITECTURES } from "@/data/architectures";

interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    project: any; // Using GitHub repo object
}

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
    if (!project) return null;

    // Find architecture data if it exists for this repo
    const archData = ARCHITECTURES[project.name] || ARCHITECTURES["WalletWave"]; // Fallback for demo

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-5xl max-h-[90vh] bg-zinc-950 border border-zinc-800 rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl glass"
                    >
                        {/* Header */}
                        <div className="p-6 md:p-8 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
                            <div>
                                <h3 className="text-2xl md:text-3xl font-bold text-white font-outfit">{project.name}</h3>
                                <p className="text-blue-400 font-mono text-xs uppercase tracking-widest mt-1">Project Showcase</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-zinc-800 rounded-full transition-colors"
                            >
                                <X className="w-6 h-6 text-zinc-400" />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                {/* Info Side */}
                                <div className="space-y-8">
                                    <div>
                                        <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                                            <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
                                            About the Project
                                        </h4>
                                        <p className="text-zinc-400 leading-relaxed">
                                            {archData.fullDescription}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 text-center">
                                            <p className="text-xs text-zinc-500 mb-1">Stars</p>
                                            <p className="text-white font-bold">{project.stargazers_count}</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 text-center">
                                            <p className="text-xs text-zinc-500 mb-1">Language</p>
                                            <p className="text-white font-bold">{project.language || "N/A"}</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 text-center">
                                            <p className="text-xs text-zinc-500 mb-1">Forks</p>
                                            <p className="text-white font-bold">{project.forks_count}</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-4">
                                        <a
                                            href={project.html_url}
                                            target="_blank"
                                            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all"
                                        >
                                            <Github className="w-5 h-5" />
                                            GitHub Repo
                                        </a>
                                        {project.homepage && (
                                            <a
                                                href={project.homepage}
                                                target="_blank"
                                                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-zinc-800 text-white font-bold rounded-xl hover:bg-zinc-700 border border-zinc-700 transition-all"
                                            >
                                                <ExternalLink className="w-5 h-5" />
                                                Live Demo
                                            </a>
                                        )}
                                    </div>
                                </div>

                                {/* Architecture Side */}
                                <div>
                                    <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                                        <Layers className="w-5 h-5 text-blue-400" />
                                        System Architecture
                                    </h4>
                                    <ArchitectureVisualizer
                                        nodes={archData.nodes}
                                        edges={archData.edges}
                                        height="400px"
                                    />
                                    <p className="text-[10px] text-zinc-500 mt-2 font-mono text-center">
                                        Interactive Data Flow Diagram
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
