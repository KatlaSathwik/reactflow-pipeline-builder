import { BaseNode } from '../components/nodes/BaseNode';

export const FilterNode = ({ id, data, selected, isConnectable }) => {
  const fields = [
    {
      id: 'condition',
      kind: 'text',
      label: 'Condition',
      defaultValue: 'value > 10',
      required: true,
    },
  ];

  const handles = [
    { id: `${id}-input`, type: 'target', side: 'left', style: { top: '50%' } },
    { id: `${id}-true`, type: 'source', side: 'right', style: { top: '35%' } },
    { id: `${id}-false`, type: 'source', side: 'right', style: { top: '70%' } },
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      selected={selected}
      isConnectable={isConnectable}
      title="Filter"
      subtitle="True / False"
      typeClassName="vs-node--filter"
      fields={fields}
      handles={handles}
      style={{ width: 250, minHeight: 140 }}
    />
  );
};

