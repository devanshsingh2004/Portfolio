"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

const events = [
    {
        date: "2024 - Present",
        title: "Project Lead & Builder",
        location: "Delhi Technological University (DTU)",
        description: "Developing high-impact projects like WalletWave and MedCore, focusing on full-stack excellence.",
        icon: "💻"
    },
    {
        date: "2023",
        title: "Treasurer - Yuvaan",
        location: "DTU Cultural Fest",
        description: "Managed full-scale events with 60k+ attendees and 60L+ budget. Led financial strategies and team coordination.",
        icon: "🎪"
    },
    {
        date: "2022",
        title: "President & Founder - SPIC MACAY",
        location: "DTU Chapter",
        description: "Established the DTU chapter and promoted Indian classical culture through workshops featuring Padma awardees.",
        icon: "🎨"
    },
    {
        date: "2021",
        title: "The Beginning",
        location: "Lucknow",
        description: "Started the journey into engineering and technology with a passion for building products that matter.",
        icon: "🚀"
    }
];

export default function Timeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div ref={containerRef} className="relative max-w-4xl mx-auto py-20 px-4">
            {/* Central Line */}
            <motion.div
                style={{ scaleY }}
                className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-transparent origin-top -translate-x-1/2"
            />

            <div className="space-y-24">
                {events.map((event, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        className={`relative flex items-center justify-between w-full ${index % 2 === 0 ? "flex-row-reverse" : "flex-row"
                            }`}
                    >
                        {/* Content Card */}
                        <div className="w-[45%] glass p-6 rounded-3xl border border-zinc-800 hover:border-zinc-600 transition-colors group">
                            <span className="text-xs font-mono text-blue-400 mb-2 block">{event.date}</span>
                            <h3 className="text-xl font-bold text-white mb-1 font-outfit">{event.title}</h3>
                            <p className="text-sm text-zinc-500 mb-4">{event.location}</p>
                            <p className="text-sm text-zinc-400 leading-relaxed">{event.description}</p>
                            <div className="mt-4 text-2xl group-hover:scale-125 transition-transform duration-300 pointer-events-none">
                                {event.icon}
                            </div>
                        </div>

                        {/* Central Dot */}
                        <div className="absolute left-1/2 w-4 h-4 rounded-full bg-zinc-900 border-2 border-white -translate-x-1/2 z-10 shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>

                        {/* Spacer for flow */}
                        <div className="w-[45%]"></div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
