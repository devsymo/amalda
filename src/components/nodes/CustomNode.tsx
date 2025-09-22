"use client"
import { Handle, Position } from '@xyflow/react';

export default function CustomNode({ data }: { data: { label: string } }) {
  return (
    <div style={{ padding: 10, border: '1px solid #ddd', borderRadius: 4, background: '#fff' }}>
      <Handle type="target" position={Position.Top} />
      <div>{data.label}</div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}