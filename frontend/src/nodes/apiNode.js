import { BaseNode } from '../components/nodes/BaseNode';

export const APINode = ({ id, data, selected, isConnectable }) => {
  const fields = [
    {
      id: 'url',
      kind: 'text',
      label: 'URL',
      defaultValue: 'https://api.example.com',
      required: true,
    },
    {
      id: 'method',
      kind: 'select',
      label: 'Method',
      defaultValue: 'GET',
      options: [
        { value: 'GET', label: 'GET' },
        { value: 'POST', label: 'POST' },
      ],
      required: true,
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
      title="API"
      subtitle="HTTP request"
      typeClassName="vs-node--api"
      fields={fields}
      handles={handles}
      style={{ width: 260, minHeight: 150 }}
    />
  );
};

