import { useEffect, useMemo } from 'react';
import { useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from '../components/nodes/BaseNode';
import { useTextVariableParser } from '../hooks/useTextVariableParser';

export const TextNode = ({ id, data, selected, isConnectable }) => {
  const textValue = data?.text ?? '{{input}}';
  const { variables, malformed } = useTextVariableParser(textValue);
  const updateNodeInternals = useUpdateNodeInternals();

  const dynamicInputHandles = useMemo(() => {
    if (!variables.length) {
      return [
        {
          id: `${id}-input-fallback`,
          type: 'target',
          side: 'left',
          style: { top: '50%' },
        },
      ];
    }

    return variables.map((variable, index) => {
      const topPercent = ((index + 1) / (variables.length + 1)) * 100;
      return {
        id: `${id}-var-${variable}`,
        type: 'target',
        side: 'left',
        style: { top: `${topPercent}%` },
      };
    });
  }, [id, variables]);

  const handleSignature = useMemo(
    () => dynamicInputHandles.map((h) => h.id).join('|'),
    [dynamicInputHandles]
  );

  useEffect(() => {
    updateNodeInternals(id);
  }, [id, handleSignature, updateNodeInternals]);

  const fields = [
    {
      id: 'text',
      kind: 'textarea',
      label: 'Text',
      rows: 4,
      defaultValue: '{{input}}',
      placeholder: 'Use variables like {{input}} or {{user.name}}',
      required: true,
    },
  ];

  const handles = [
    ...dynamicInputHandles,
    {
      id: `${id}-output`,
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
      title="Text"
      subtitle={
        malformed
          ? 'Malformed template braces detected'
          : variables.length
            ? `Vars: ${variables.join(', ')}`
            : 'No vars detected'
      }
      typeClassName="vs-node--text"
      fields={fields}
      handles={handles}
      style={{ width: 320, minHeight: 190 }}
    />
  );
};
