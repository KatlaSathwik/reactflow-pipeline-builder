import { BaseNode } from '../components/nodes/BaseNode';

export const DelayNode = ({ id, data, selected, isConnectable }) => {
  const fields = [
    {
      id: 'milliseconds',
      kind: 'number',
      label: 'Delay (ms)',
      defaultValue: 500,
      required: true,
      validate: (value) => (value >= 0 ? true : 'Delay must be >= 0'),
    },
  ];

  const handles = [
    { id: `${id}-input`, type: 'target', side: 'left', style: { top: '50%' } },
    { id: `${id}-output`, type: 'source', side: 'right', style: { top: '50%' } },
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      selected={selected}
      isConnectable={isConnectable}
      title="Delay"
      subtitle="Wait"
      typeClassName="vs-node--delay"
      fields={fields}
      handles={handles}
      style={{ width: 230, minHeight: 130 }}
    />
  );
};

