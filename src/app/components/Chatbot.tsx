"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send, X, User, Bot } from "lucide-react";

interface Message {
    role: "user" | "assistant";
    content: string;
}

const KNOWLEDGE_BASE = [
    {
        keywords: ["who", "intro", "about", "devansh"],
        a: "I'm Devansh Singh, a passionate Engineer and Builder currently at Delhi Technological University. I specialize in backend development and solving complex problems with efficient algorithms. I love turning ideas into scalable digital products!"
    },
    {
        keywords: ["project", "build", "work"],
        a: "I've built several flagship projects: \n1. WalletWave (Fintech Dashboard)\n2. MedCore (Healthcare Management)\nYou can click on any project card in the grid to see its detailed system architecture!"
    },
    {
        keywords: ["walletwave", "fintech", "payment"],
        a: "WalletWave is a high-performance fintech platform built with the MERN stack (MongoDB, Express, React, Node). It features real-time transaction tracking and secure Stripe integration."
    },
    {
        keywords: ["medcore", "medical", "health"],
        a: "MedCore is an end-to-end healthcare system built with Next.js. It leverages Appwrite for secure Authentication and Database management, and integrates the Twilio API to send automated SMS alerts for appointment scheduling, cancellations, or updates."
    },
    {
        keywords: ["tech", "stack", "skill", "expertise"],
        a: "My core expertise lies in DSA and Backend Development. I'm proficient in the MERN stack, Next.js 14, TypeScript, PostgreSQL, Framer Motion, and Three.js for interactive experiences."
    },
    {
        keywords: ["education", "study", "university", "dtu", "school"],
        a: "I'm pursuing a B.Tech in Mathematics and Computing at Delhi Technological University (2022-2026). Previously, I studied at Mary Gardiner's Convent School (84.4%) and St. Mary's Convent (90.2%) in Lucknow."
    },
    {
        keywords: ["journey", "experience", "timeline", "story"],
        a: "My journey started in Lucknow, leading me to DTU in Delhi. Along the way, I founded the SPIC MACAY chapter at DTU and served as the Treasurer for Yuvaan, managing large-scale events and budgets."
    },
    {
        keywords: ["contact", "email", "phone", "reach", "hire", "touch", "linkedin", "github"],
        a: "You can reach me at devanshms1103@gmail.com or call +91 9519807616. Also, check out my LinkedIn (devansh-singh-54004725a) and GitHub (devanshsingh2004)!"
    },
    {
        keywords: ["resume", "cv"],
        a: "You can view my full resume here: https://drive.google.com/file/d/1u5EccqjKg3cTuBJtbMs_PGpIGr4dN_oE/view?usp=sharing"
    }
];

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: "assistant", content: "Hi! I'm Devansh's AI assistant. Ask me about his projects, education, journey, or how to get in touch!" }
    ]);
    const [input, setInput] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage: Message = { role: "user", content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");

        // Improved matching logic
        setTimeout(() => {
            const lowerInput = input.toLowerCase();
            const match = KNOWLEDGE_BASE.find(kb =>
                kb.keywords.some(key => lowerInput.includes(key))
            );

            const assistantMessage: Message = {
                role: "assistant",
                content: match ? match.a : "I'm not quite sure about that, but I can tell you about Devansh's projects, his journey at DTU, or his contact info! What would you like to know?"
            };
            setMessages((prev) => [...prev, assistantMessage]);
        }, 600);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="mb-4 w-80 md:w-96 h-[500px] glass rounded-3xl border border-zinc-800 flex flex-col shadow-2xl overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                                    <Bot className="w-5 h-5 text-blue-400" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-white">DevanshAI</h3>
                                    <div className="flex items-center gap-1">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                                        <span className="text-[10px] text-zinc-400">Online</span>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div ref={scrollRef} className="flex-grow p-4 overflow-y-auto space-y-4">
                            {messages.map((m, i) => (
                                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                                    <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.role === "user"
                                        ? "bg-blue-600 text-white rounded-tr-none"
                                        : "bg-zinc-800 text-zinc-300 rounded-tl-none border border-zinc-700"
                                        }`}>
                                        {m.content}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Suggestions */}
                        <div className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar">
                            {["Tell me about yourself", "Show projects", "Your journey", "Education", "Contact"].map((text, i) => (
                                <button
                                    key={i}
                                    onClick={() => setInput(text)}
                                    className="whitespace-nowrap px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-[10px] text-zinc-400 hover:border-zinc-600 hover:text-white transition-all"
                                >
                                    {text}
                                </button>
                            ))}
                        </div>

                        {/* Input */}
                        <div className="p-4 border-t border-zinc-800 flex gap-2">
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                placeholder="Ask something..."
                                className="flex-grow bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                            />
                            <button
                                onClick={handleSend}
                                className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-colors"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:bg-blue-500 transition-colors relative"
            >
                <MessageSquare className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-black"></span>
            </motion.button>
        </div>
    );
}
