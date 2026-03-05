"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Phone, ExternalLink } from "lucide-react";

export default function Contact() {
    const socialLinks = [
        {
            name: "GitHub",
            icon: <Github className="w-6 h-6" />,
            url: "https://github.com/devanshsingh2004",
            color: "hover:text-white"
        },
        {
            name: "LinkedIn",
            icon: <Linkedin className="w-6 h-6" />,
            url: "https://www.linkedin.com/in/devansh-singh-54004725a",
            color: "hover:text-blue-400"
        }
    ];

    return (
        <section id="contact" className="py-24 px-4 max-w-7xl mx-auto">
            <div className="glass p-12 rounded-[3rem] border border-zinc-800 relative overflow-hidden text-center">
                {/* Decorative Background */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full"></div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative z-10"
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-outfit">
                        Get In Touch
                    </h2>
                    <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-12">
                        Whether you have questions, want to discuss my projects, or explore potential collaborations, feel free to reach out.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                        {/* Email Card */}
                        <a
                            href="mailto:devanshms1103@gmail.com"
                            className="p-6 glass rounded-2xl border border-zinc-800 hover:border-zinc-600 transition-all flex flex-col items-center gap-4 group"
                        >
                            <div className="p-4 bg-red-500/10 rounded-2xl group-hover:scale-110 transition-transform">
                                <Mail className="w-8 h-8 text-red-400" />
                            </div>
                            <div className="text-center">
                                <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest">Email Me</p>
                                <p className="text-white font-bold">devanshms1103@gmail.com</p>
                            </div>
                        </a>

                        {/* Phone Card */}
                        <a
                            href="tel:+919519807616"
                            className="p-6 glass rounded-2xl border border-zinc-800 hover:border-zinc-600 transition-all flex flex-col items-center gap-4 group"
                        >
                            <div className="p-4 bg-green-500/10 rounded-2xl group-hover:scale-110 transition-transform">
                                <Phone className="w-8 h-8 text-green-400" />
                            </div>
                            <div className="text-center">
                                <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest">Call Me</p>
                                <p className="text-white font-bold">+91 9519807616</p>
                            </div>
                        </a>

                        {/* Social Links Card */}
                        <div className="p-6 glass rounded-2xl border border-zinc-800 flex flex-col items-center gap-4">
                            <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest">Social Media</p>
                            <div className="flex gap-6">
                                {socialLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`text-zinc-400 transition-all transform hover:scale-125 ${link.color}`}
                                    >
                                        {link.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <motion.div
                            animate={{ y: [0, -5, 0] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        >
                            <div className="px-6 py-2 bg-black rounded-full text-xs font-bold text-white uppercase tracking-[0.2em]">
                                Available for New Opportunities
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
