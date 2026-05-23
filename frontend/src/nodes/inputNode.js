import { BaseNode } from '../components/nodes/BaseNode';

export const InputNode = ({ id, data, selected, isConnectable }) => {
  const fields = [
    {
      id: 'inputName',
      kind: 'text',
      label: 'Name',
      defaultValue: id.replace('customInput-', 'input_'),
      required: true,
    },
    {
      id: 'inputType',
      kind: 'select',
      label: 'Type',
      defaultValue: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'File', label: 'File' },
      ],
      required: true,
    },
  ];

  const handles = [
    {
      id: `${id}-value`,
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
      title="Input"
      typeClassName="vs-node--input"
      fields={fields}
      handles={handles}
      style={{ width: 240, minHeight: 120 }}
    />
  );
};
