import { BaseNode } from '../components/nodes/BaseNode';

export const JSONNode = ({ id, data, selected, isConnectable }) => {
  const fields = [
    {
      id: 'json',
      kind: 'textarea',
      label: 'JSON',
      rows: 5,
      defaultValue: '{\n  "key": "value"\n}',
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
      title="JSON"
      subtitle="Parse / shape"
      typeClassName="vs-node--json"
      fields={fields}
      handles={handles}
      style={{ width: 280, minHeight: 190 }}
    />
  );
};

