import React from 'react';
import { useStore } from '../../store';
import { NodeContainer } from './NodeContainer';
import { NodeHeader } from './NodeHeader';
import { NodeHandles } from './NodeHandles';
import { NodeFields } from './NodeFields';

export const BaseNode = ({
  id,
  data,
  selected,
  isConnectable,
  title,
  subtitle,
  typeClassName,
  handles = [],
  fields = [],
  style,
}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const values = data || {};

  const onFieldChange = (fieldId, value) => {
    updateNodeField(id, fieldId, value);
  };

  const inputHandles = handles.filter((h) => h.type === 'target');
  const outputHandles = handles.filter((h) => h.type === 'source');

  return (
    <NodeContainer selected={selected} typeClassName={typeClassName} style={style}>
      <NodeHeader title={title} subtitle={subtitle} />
      <NodeHandles handles={inputHandles} isConnectable={isConnectable} />
      <NodeFields fields={fields} values={values} onFieldChange={onFieldChange} />
      <NodeHandles handles={outputHandles} isConnectable={isConnectable} />
    </NodeContainer>
  );
};

