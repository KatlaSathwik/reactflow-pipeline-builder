import { BaseNode } from '../components/nodes/BaseNode';

export const LLMNode = ({ id, data, selected, isConnectable }) => {
  const fields = [
    {
      id: 'model',
      kind: 'select',
      label: 'Model',
      defaultValue: 'gpt-4o-mini',
      options: [
        { value: 'gpt-4o-mini', label: 'gpt-4o-mini' },
        { value: 'gpt-4.1-mini', label: 'gpt-4.1-mini' },
      ],
    },
    {
      id: 'temperature',
      kind: 'number',
      label: 'Temp',
      defaultValue: 0.7,
      validate: (value) => (value >= 0 && value <= 2) || 'Temp must be between 0 and 2',
    },
  ];

  const handles = [
    {
      id: `${id}-system`,
      type: 'target',
      side: 'left',
      style: { top: '33%' },
    },
    {
      id: `${id}-prompt`,
      type: 'target',
      side: 'left',
      style: { top: '66%' },
    },
    {
      id: `${id}-response`,
      type: 'source',
      side: 'right',
      style: { top: '50%' },
    },
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      selected={selected}
      isConnectable={isConnectable}
      title="LLM"
      subtitle="Prompt + completion"
      typeClassName="vs-node--llm"
      fields={fields}
      handles={handles}
      style={{ width: 260, minHeight: 150 }}
    />
  );
};
