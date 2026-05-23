import React from 'react';

export const NodeContainer = ({ selected, typeClassName = '', style, children }) => {
  const classes = [
    'vs-node',
    typeClassName,
    selected ? 'vs-node--selected' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={style}>
      {children}
    </div>
  );
};

