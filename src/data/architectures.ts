import { Node, Edge } from 'reactflow';

export interface ProjectArchitecture {
    nodes: Node[];
    edges: Edge[];
}

export const ARCHITECTURES: Record<string, ProjectArchitecture & { title: string, fullDescription: string }> = {
    "WalletWave": {
        title: "WalletWave",
        fullDescription: "A high-performance fintech platform built with the MERN stack, featuring real-time transaction tracking and secure Stripe payment integration.",
        nodes: [
            { id: '1', type: 'custom', data: { label: 'Client App', description: 'Next.js / Tailwind', icon: '👤', color: 'bg-blue-500/20' }, position: { x: 250, y: 0 } },
            { id: '2', type: 'custom', data: { label: 'Auth Layer', description: 'JWT / Bcrypt', icon: '🔐', color: 'bg-red-500/20' }, position: { x: 250, y: 120 } },
            { id: '3', type: 'custom', data: { label: 'Backend API', description: 'Node.js / Express', icon: '🚀', color: 'bg-yellow-500/20' }, position: { x: 250, y: 240 } },
            { id: '4', type: 'custom', data: { label: 'Stripe API', description: 'Payment Orchestration', icon: '💳', color: 'bg-indigo-500/20' }, position: { x: 100, y: 360 } },
            { id: '5', type: 'custom', data: { label: 'MongoDB', description: 'Transaction Ledger', icon: '🍃', color: 'bg-green-500/20' }, position: { x: 400, y: 360 } },
        ],
        edges: [
            { id: 'e1-2', source: '1', target: '2', animated: true },
            { id: 'e2-3', source: '2', target: '3' },
            { id: 'e3-4', source: '3', target: '4', animated: true },
            { id: 'e3-5', source: '3', target: '5' },
            { id: 'e4-3', source: '4', target: '3', animated: true },
        ]
    },
    "MedCore": {
        title: "MedCore",
        fullDescription: "An end-to-end healthcare platform using Appwrite for secure authentication and real-time database management, with Twilio integration for automated appointment notifications.",
        nodes: [
            { id: '1', type: 'custom', data: { label: 'Patient Portal', description: 'Next.js Interface', icon: '🏥', color: 'bg-blue-400/20' }, position: { x: 100, y: 0 } },
            { id: '2', type: 'custom', data: { label: 'Doctor Hub', description: 'Admin Tools', icon: '🩺', color: 'bg-emerald-500/20' }, position: { x: 400, y: 0 } },
            { id: '3', type: 'custom', data: { label: 'Appwrite', description: 'Auth & NoSQL DB', icon: '🔥', color: 'bg-red-500/20' }, position: { x: 250, y: 150 } },
            { id: '4', type: 'custom', data: { label: 'Twilio API', description: 'SMS Notifications', icon: '💬', color: 'bg-red-600/20' }, position: { x: 250, y: 300 } },
        ],
        edges: [
            { id: 'e1-3', source: '1', target: '3', animated: true },
            { id: 'e2-3', source: '2', target: '3', animated: true },
            { id: 'e3-4', source: '3', target: '4', animated: true, label: 'Trigger SMS' },
        ]
    }
};
