"use client";
import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, Background } from '@xyflow/react';
import CustomNode from '@/components/nodes/custom-node';
import PlaceholderNodeDemo from '@/components/nodes/placeholder-node';
import '@xyflow/react/dist/style.css';

const initialNodes = [
  { id: 'n1', position: { x: 0, y: 0 }, data: { label: 'Node 1' }, type: 'custom' },
  { id: 'n2', position: { x: 200, y: 0 }, data: { label: 'Node 2' }, type: 'custom' },
  { id: 'p1', position: { x: 300, y: 0 }, data: {}, type: 'placeholder' },
];
const initialEdges = [{ id: 'n1-n2', source: 'n1', target: 'n2' }, { id: 'n2-p1', source: 'n2', target: 'p1' }];

const nodeTypes = {
  custom: CustomNode,
  placeholder: PlaceholderNodeDemo,
};

export default function ExecutionFlow() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  const onNodesChange = useCallback(
    (changes: any) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes: any) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params: any) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
  );

  return (
    <div className="w-full h-full min-h-[600px] border border-dashed border-zinc-200 dark:border-zinc-700 rounded-lg">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background />
      </ReactFlow>
    </div>
  );
}