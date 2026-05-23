import { BaseNode } from '../components/nodes/BaseNode';

export const OutputNode = ({ id, data, selected, isConnectable }) => {
  const fields = [
    {
      id: 'outputName',
      kind: 'text',
      label: 'Name',
      defaultValue: id.replace('customOutput-', 'output_'),
      required: true,
    },
    {
      id: 'outputType',
      kind: 'select',
      label: 'Type',
      defaultValue: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'Image', label: 'Image' },
      ],
      required: true,
    },
  ];

  const handles = [
    {
      id: `${id}-value`,
      type: 'target',
      side: 'left',
      style: { top: '50%' },
    },
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      selected={selected}
      isConnectable={isConnectable}
      title="Output"
      typeClassName="vs-node--output"
      fields={fields}
      handles={handles}
      style={{ width: 240, minHeight: 120 }}
    />
  );
};
