"use client"
import React, { memo } from "react";
import { NodeProps, Position } from "@xyflow/react";
 
import { BaseHandle } from "@/components/nodes/base-handle-template";
import { BaseNode, BaseNodeContent } from "@/components/nodes/base-node-template";

export default function CustomNode({ data }: { data: { label: string } }) {
  return (
    <BaseNode>
      <BaseNodeContent>
        <BaseHandle id="target-1" type="target" position={Position.Left} />
        <div>{data.label}</div>
        <BaseHandle id="source-1" type="source" position={Position.Right} />
      </BaseNodeContent>
    </BaseNode>
  );
}