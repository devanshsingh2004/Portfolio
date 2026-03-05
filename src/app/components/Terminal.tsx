"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X } from "lucide-react";

const COMMANDS = {
    help: "Available commands: projects, skills, experience, contact, clear, exit",
    projects: "WalletWave, MedCore, Pollify, ChhavaBot, CryptoTracker",
    skills: "Next.js, TypeScript, React, Node.js, MongoDB, Three.js, GSAP",
    experience: "Lead at Yuvaan, Member at SPIC MACAY, Full-stack Developer",
    contact: "Email: devansh@example.com | GitHub: github.com/devansh-singh",
};

export default function Terminal() {
    const [isOpen, setIsOpen] = useState(false);
    const [history, setHistory] = useState<string[]>(["Welcome to Devansh's Terminal. Type 'help' to see commands."]);
    const [input, setInput] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "k") {
                e.preventDefault();
                setIsOpen((prev) => !prev);
            }
            if (e.key === "Escape") {
                setIsOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history]);

    const handleCommand = (e: React.FormEvent) => {
        e.preventDefault();
        const cmd = input.trim().toLowerCase();
        if (!cmd) return;

        if (cmd === "clear") {
            setHistory([]);
        } else if (cmd === "exit") {
            setIsOpen(false);
        } else if (COMMANDS[cmd as keyof typeof COMMANDS]) {
            setHistory((prev) => [...prev, `> ${input}`, COMMANDS[cmd as keyof typeof COMMANDS]]);
        } else {
            setHistory((prev) => [...prev, `> ${input}`, `Command not found: ${cmd}. Type 'help' for assistance.`]);
        }
        setInput("");
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                >
                    <motion.div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-2xl h-[400px] bg-zinc-950 rounded-xl border border-zinc-800 shadow-2xl flex flex-col overflow-hidden font-mono"
                    >
                        {/* Title Bar */}
                        <div className="bg-zinc-900 px-4 py-2 flex justify-between items-center border-b border-zinc-800">
                            <div className="flex items-center gap-2">
                                <TerminalIcon className="w-4 h-4 text-green-500" />
                                <span className="text-xs text-zinc-400">devansh@universe: ~</span>
                            </div>
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                                <button onClick={() => setIsOpen(false)}>
                                    <X className="w-3 h-3 text-zinc-500 hover:text-white transition-colors" />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div ref={scrollRef} className="flex-grow p-4 overflow-y-auto text-sm space-y-2">
                            {history.map((line, i) => (
                                <div key={i} className={line.startsWith(">") ? "text-blue-400" : "text-zinc-300"}>
                                    {line}
                                </div>
                            ))}
                            <form onSubmit={handleCommand} className="flex items-center gap-2">
                                <span className="text-green-500">$</span>
                                <input
                                    ref={inputRef}
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    className="flex-grow bg-transparent border-none outline-none text-white p-0"
                                    autoFocus
                                />
                            </form>
                        </div>

                        {/* Footer */}
                        <div className="px-4 py-2 bg-zinc-900/50 border-t border-zinc-800 text-[10px] text-zinc-500">
                            Tip: Type 'projects' to see my work. Press ESC to close.
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
