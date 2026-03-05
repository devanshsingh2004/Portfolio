"use client";

import { motion } from "framer-motion";
import { Star, GitFork, ExternalLink, Layers } from "lucide-react";
import { useState } from "react";
import ProjectModal from "./ProjectModal";

interface ProjectCardProps {
    repo: any;
}

export default function ProjectCard({ repo }: ProjectCardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group relative h-full glass rounded-[2rem] border border-zinc-800 p-8 transition-all hover:bg-zinc-900/50 hover:border-blue-500/30 overflow-hidden cursor-pointer"
                onClick={() => setIsModalOpen(true)}
            >
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Layers className="w-6 h-6 text-blue-500" />
                </div>

                <div className="flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">{repo.language || "Code"}</span>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors font-outfit">
                        {repo.name}
                    </h3>

                    <p className="text-zinc-400 text-sm mb-6 flex-grow leading-relaxed">
                        {repo.description || "Experimental engineering project pushing the boundaries of web architecture and design."}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-zinc-800 group-hover:border-zinc-700">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors">
                                <Star className="w-4 h-4" />
                                <span className="text-xs font-mono">{repo.stargazers_count}</span>
                            </div>
                            <div className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors">
                                <GitFork className="w-4 h-4" />
                                <span className="text-xs font-mono">{repo.forks_count}</span>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <span className="p-2 rounded-full bg-zinc-900 border border-zinc-800 group-hover:border-blue-500/30 transition-all text-zinc-400 hover:text-white">
                                <ExternalLink className="w-4 h-4" />
                            </span>
                        </div>
                    </div>
                </div>
            </motion.div>

            <ProjectModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                project={repo}
            />
        </>
    );
}
