import { BaseNode } from '../components/nodes/BaseNode';

export const MathNode = ({ id, data, selected, isConnectable }) => {
  const fields = [
    {
      id: 'operation',
      kind: 'select',
      label: 'Operation',
      defaultValue: '+',
      options: ['+', '-', '*', '/'],
      required: true,
    },
  ];

  const handles = [
    { id: `${id}-a`, type: 'target', side: 'left', style: { top: '35%' } },
    { id: `${id}-b`, type: 'target', side: 'left', style: { top: '70%' } },
    { id: `${id}-result`, type: 'source', side: 'right', style: { top: '50%' } },
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      selected={selected}
      isConnectable={isConnectable}
      title="Math"
      subtitle="Arithmetic"
      typeClassName="vs-node--math"
      fields={fields}
      handles={handles}
      style={{ width: 240, minHeight: 130 }}
    />
  );
};

