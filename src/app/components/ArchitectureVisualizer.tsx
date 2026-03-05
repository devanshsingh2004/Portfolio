"use client";

import React, { useMemo } from 'react';
import ReactFlow, {
    Background,
    Controls,
    Handle,
    Position,
    NodeProps,
    Edge,
    Node,
} from 'reactflow';
import 'reactflow/dist/style.css';

const CustomNode = ({ data, selected }: NodeProps) => {
    return (
        <div className={`px-4 py-2 shadow-md rounded-md bg-zinc-900 border-2 transition-all ${selected ? 'border-blue-500' : 'border-zinc-800'} glass`}>
            <Handle type="target" position={Position.Top} className="w-16 !bg-zinc-700" />
            <div className="flex flex-col">
                <div className="flex items-center">
                    <div className={`p-2 rounded-full mr-2 ${data.color || 'bg-blue-500/20'}`}>
                        <span className="text-lg">{data.icon}</span>
                    </div>
                    <div className="ml-2 text-left">
                        <div className="text-[10px] font-bold text-white uppercase tracking-tighter">{data.label}</div>
                        <div className="text-[8px] text-zinc-500 font-mono">{data.description}</div>
                    </div>
                </div>
            </div>
            <Handle type="source" position={Position.Bottom} className="w-16 !bg-zinc-700" />
        </div>
    );
};

const nodeTypes = {
    custom: CustomNode,
};

const ARCHITECTURES = {
    nodes: [
        {
            id: '1',
            type: 'custom',
            data: {
                label: 'User Interface',
                description: 'Next.js 14 Web App',
                icon: '🌐',
                color: 'bg-blue-500/20'
            },
            position: { x: 250, y: 0 },
        },
        {
            id: '2',
            type: 'custom',
            data: {
                label: 'API Gateway',
                description: 'Vercel Edge Functions',
                icon: '⚡',
                color: 'bg-yellow-500/20'
            },
            position: { x: 250, y: 150 },
        },
        {
            id: '3',
            type: 'custom',
            data: {
                label: 'Auth Service',
                description: 'NextAuth / Clerk',
                icon: '🔐',
                color: 'bg-purple-500/20'
            },
            position: { x: 100, y: 300 },
        },
        {
            id: '4',
            type: 'custom',
            data: {
                label: 'Database',
                description: 'PostgreSQL / Prisma',
                icon: '📁',
                color: 'bg-green-500/20'
            },
            position: { x: 400, y: 300 },
        },
    ] as Node[],
    edges: [
        { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#00d2ff' } },
        { id: 'e2-3', source: '2', target: '3', style: { stroke: '#a855f7' } },
        { id: 'e2-4', source: '2', target: '4', style: { stroke: '#22c55e' } },
    ] as Edge[],
};

interface ArchitectureVisualizerProps {
    nodes?: Node[];
    edges?: Edge[];
    height?: string;
}

export default function ArchitectureVisualizer({ nodes, edges, height = "400px" }: ArchitectureVisualizerProps) {
    const currentNodes = useMemo(() => nodes || ARCHITECTURES.nodes, [nodes]);
    const currentEdges = useMemo(() => edges || ARCHITECTURES.edges, [edges]);

    return (
        <div
            style={{ height }}
            className="w-full bg-black/40 rounded-3xl border border-zinc-800 glass relative overflow-hidden"
        >
            <ReactFlow
                nodes={currentNodes}
                edges={currentEdges}
                nodeTypes={nodeTypes}
                fitView
                className="particles-container"
            >
                <Background color="#333" gap={20} />
                <Controls />
            </ReactFlow>
        </div>
    );
}
