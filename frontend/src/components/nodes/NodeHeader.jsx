import React from 'react';

export const NodeHeader = ({ title, subtitle }) => {
  return (
    <div className="vs-node__header">
      <div className="vs-node__title">{title}</div>
      {subtitle ? <div className="vs-node__subtitle">{subtitle}</div> : null}
    </div>
  );
};

