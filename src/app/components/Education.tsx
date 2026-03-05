"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, School } from "lucide-react";

const EDUCATION = [
    {
        institution: "Delhi Technological University, Delhi",
        degree: "B.Tech. in Mathematics and Computing Engineering",
        duration: "2022 - 2026",
        details: "Focusing on advanced mathematics, computing principles, and software engineering.",
        subjects: ["Data Structures and Algorithms (DSA)", "Object Oriented Programming (OOPS)", "Computer Networks (CN)", "Operating Systems (OS)", "Database Management Systems (DBMS)", "System Design"],
        icon: <GraduationCap className="w-6 h-6" />
    },
    {
        institution: "Mary Gardiner's Convent School, Lucknow",
        degree: "Senior Secondary, CBSE Board",
        duration: "2022",
        details: "Score: 84.4%",
        icon: <School className="w-6 h-6" />
    },
    {
        institution: "St. Mary's Convent Inter College",
        degree: "High School, ICSE Board",
        duration: "2020",
        details: "Score: 90.2%",
        icon: <School className="w-6 h-6" />
    }
];

export default function Education() {
    return (
        <section id="education" className="py-24 px-4 bg-zinc-950/30">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 font-outfit text-center">
                    Education
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {EDUCATION.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass p-8 rounded-3xl border border-zinc-800 hover:border-blue-500/30 transition-all group"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                                <div className="text-blue-400">{edu.icon}</div>
                            </div>

                            <span className="text-xs font-mono text-zinc-500 mb-2 block">{edu.duration}</span>
                            <h3 className="text-xl font-bold text-white mb-2 font-outfit">{edu.institution}</h3>
                            <p className="text-blue-400 font-semibold text-sm mb-4">{edu.degree}</p>
                            <p className="text-zinc-400 text-sm mb-6 leading-relaxed">{edu.details}</p>

                            {edu.subjects && (
                                <div className="pt-6 border-t border-zinc-800">
                                    <div className="flex items-center gap-2 mb-4">
                                        <BookOpen className="w-4 h-4 text-zinc-500" />
                                        <span className="text-xs font-bold text-zinc-300 uppercase tracking-widest">Studied</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {edu.subjects.map((sub, i) => (
                                            <span key={i} className="text-[10px] px-2 py-1 bg-zinc-900 text-zinc-400 rounded-md border border-zinc-800">
                                                {sub}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
