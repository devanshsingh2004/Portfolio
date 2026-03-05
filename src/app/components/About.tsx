"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Download, Code2, Database } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-24 px-4 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-12">
                {/* Profile Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative w-64 h-64 md:w-80 md:h-80"
                >
                    <div className="absolute inset-0 bg-blue-500 rounded-3xl rotate-6 opacity-20 blur-2xl"></div>
                    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-zinc-800 glass">
                        <Image
                            src="/devansh.jpg"
                            alt="Devansh Singh"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </motion.div>

                {/* About Content */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex-1"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-outfit">
                        About Me
                    </h2>
                    <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                        I am a passionate <span className="text-white font-semibold">Engineer, Builder, and Storyteller</span> currently pursuing my B.Tech at Delhi Technological University. I specialize in building robust backend systems and solving complex problems through efficient algorithms.
                    </p>

                    {/* Expertise */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                        <div className="p-4 glass rounded-2xl border border-zinc-800 flex items-center gap-4">
                            <div className="p-2 bg-blue-500/10 rounded-lg">
                                <Code2 className="w-6 h-6 text-blue-400" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold">DSA Expert</h3>
                                <p className="text-xs text-zinc-500">Problem Solving & Optimization</p>
                            </div>
                        </div>
                        <div className="p-4 glass rounded-2xl border border-zinc-800 flex items-center gap-4">
                            <div className="p-2 bg-purple-500/10 rounded-lg">
                                <Database className="w-6 h-6 text-purple-400" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold">Backend Dev</h3>
                                <p className="text-xs text-zinc-500">Scalable Systems & APIs</p>
                            </div>
                        </div>
                    </div>

                    <a
                        href="https://drive.google.com/file/d/1u5EccqjKg3cTuBJtbMs_PGpIGr4dN_oE/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-zinc-200 transition-all transform hover:scale-105"
                    >
                        <Download className="w-5 h-5" />
                        View Resume
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
