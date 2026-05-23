import React from 'react';
import { Handle, Position } from 'reactflow';

const positionMap = {
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
  bottom: Position.Bottom,
};

export const NodeHandles = ({ handles = [], isConnectable = true }) => {
  return (
    <>
      {handles.map((handle) => {
        const position = positionMap[handle.side] || Position.Right;
        return (
          <Handle
            key={handle.id}
            id={handle.id}
            type={handle.type}
            position={position}
            isConnectable={isConnectable}
            className="vs-node__handle"
            style={handle.style}
          />
        );
      })}
    </>
  );
};

